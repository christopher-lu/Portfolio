/** Render historical release chronology as Month Year, never an exact day. */
export function formatProjectVersionDate(value: string): string {
  // Accept a canonical YYYY-MM month or a legacy YYYY-MM-DD value.
  const match = /^(\d{4})-(0[1-9]|1[0-2])(?:-\d{2})?$/.exec(value);
  if (!match) {
    throw new Error(`Invalid project version date: ${value}`);
  }

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
  }).format(new Date(Date.UTC(year, monthIndex, 1)));
}
