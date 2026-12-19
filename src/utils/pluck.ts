/** Synthesizes a plucked steel string (Karplus–Strong): a short noise burst circulating in a tuned, damped loop. */
export function pluckSamples(frequency: number, sampleRate: number, seconds = 4): Float32Array<ArrayBuffer> {
	const output = new Float32Array(Math.floor(sampleRate * seconds));
	const period = sampleRate / frequency;
	// The loop's averaging filter adds half a sample of delay; an all-pass filter supplies the fractional rest.
	const delay = Math.floor(period - 0.6);
	const fraction = period - 0.5 - delay;
	const allpass = (1 - fraction) / (1 + fraction);
	const ringTime = Math.max(3.5, 8 - frequency / 100);
	const damping = 10 ** (-3 / (frequency * ringTime));

	// Soften the noise like a fingertip, then notch it as if picked about 1/6 along the string.
	const noise = new Float32Array(delay);
	let smooth = 0;
	for (let n = 0; n < delay; n += 1) {
		smooth += 0.45 * (Math.random() * 2 - 1 - smooth);
		noise[n] = smooth;
	}
	const pick = Math.max(1, Math.round(delay / 6));
	// Wrapping around the burst keeps its average at zero, so the string has no DC offset.
	for (let n = 0; n < delay; n += 1) output[n] = noise[n] - noise[(n - pick + delay) % delay];

	let previousInput = 0;
	let previousOutput = 0;
	for (let n = delay; n < output.length; n += 1) {
		const averaged = damping * 0.5 * (output[n - delay] + (n > delay ? output[n - delay - 1] : 0));
		previousOutput = allpass * averaged + previousInput - allpass * previousOutput;
		previousInput = averaged;
		output[n] = previousOutput;
	}

	let peak = 0;
	for (const sample of output) peak = Math.max(peak, Math.abs(sample));
	const fadeStart = output.length * 0.8;
	for (let n = 0; n < output.length; n += 1) {
		const fade = n < fadeStart ? 1 : (output.length - n) / (output.length - fadeStart);
		output[n] *= fade / (peak || 1);
	}
	return output;
}
