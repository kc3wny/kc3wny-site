/**
 * Parse a date string (YYYY-MM-DD) as a local date, avoiding timezone issues.
 * Using new Date("YYYY-MM-DD") parses as UTC, which can shift the date in local time.
 */
export function parseLocalDate(dateString: string): Date {
	const [year, month, day] = dateString.split("-").map(Number);
	return new Date(year, month - 1, day);
}

/** How long a project keeps its NEW badge after `publishedAt`. */
const NEW_BADGE_DAYS = 14;

/** True until two weeks after the given publish date (YYYY-MM-DD). */
export function isRecentlyPublished(publishedAt: string): boolean {
	const expires = parseLocalDate(publishedAt);
	expires.setDate(expires.getDate() + NEW_BADGE_DAYS);
	return Date.now() < expires.getTime();
}
