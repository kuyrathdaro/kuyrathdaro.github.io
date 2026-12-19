export const formatDate = (date: Date, yearOnly = false): string =>
	date.toLocaleDateString('en-US', { year: 'numeric', timeZone: 'UTC', ...(!yearOnly && { month: 'short', day: 'numeric' }) });

/** Machine-readable value for a <time> element. */
export const isoDate = (date: Date, yearOnly = false): string => date.toISOString().slice(0, yearOnly ? 4 : 10);
