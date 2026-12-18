const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

/**
 * Parses dates written like "Sunday, December 6, 2026" or "December 6, 2026"
 * into a local-time Date at midnight. Returns null if it can't be read.
 * (Parsed by hand because browsers disagree on strings with a weekday.)
 */
export const parseProgramDate = (text: string): Date | null => {
  const match = text.match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (!match) return null;
  const month = MONTHS.indexOf(match[1].toLowerCase());
  if (month === -1) return null;
  return new Date(Number(match[3]), month, Number(match[2]));
};

/** Midnight today, local time. */
export const startOfToday = (): Date => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};
