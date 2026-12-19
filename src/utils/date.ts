/** Formats "2026-01-31", "2026-01", or "2026", showing only the parts given. */
export const formatDate = (date: string): string =>
	new Date(date).toLocaleDateString('en-US', {
		year: 'numeric',
		timeZone: 'UTC',
		...(date.length > 4 && { month: 'short' }),
		...(date.length > 7 && { day: 'numeric' }),
	});
