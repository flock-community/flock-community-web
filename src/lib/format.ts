/** "2027-01-31" -> "31/1/2027" (Webflow's d/m/yyyy) */
export function dmy(value: string): string {
  const d = new Date(value);
  return `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
}

/** "2024-06-06" -> "June 6, 2024" (Webflow's long date format) */
export const longDate = (value: string): string =>
  new Date(value).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Escape text for use inside HTML (only needed where we build HTML strings ourselves). */
export const escapeHtml = (s = ''): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
