/**
 * Converts seconds to hours, minutes, and seconds.
 * @param seconds the number of seconds to convert
 * @returns an object containing the hours, minutes, and seconds
 */
export function convertSecondsToHours(seconds: number): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return { hours, minutes, seconds: remainingSeconds };
}

/**
 * Converts an ISO string to a date and time string in the specified locale.
 * @param isoString the iso string to convert
 * @param locale the language locale to use for formatting
 * @returns an object containing the formatted date and time strings
 */
export function convertISOToDate(
  isoString: string,
  locale: string,
): {
  date: string;
  time: string;
} {
  const date = new Date(isoString);
  return {
    date: date.toLocaleDateString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),

    time: date.toLocaleTimeString(locale, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: locale === "en-US",
    }),
  };
}

/**
 * Formats an ISO timestamp as a localized relative time (e.g. "5 minutes ago").
 * @param isoString the iso string to compare with the current time
 * @param locale the language locale to use for formatting
 * @returns the relative time string
 */
export function getRelativeTime(isoString: string, locale: string): string {
  const diffMs = new Date(isoString).getTime() - Date.now();
  const absMs = Math.abs(diffMs);
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });

  if (absMs < 60_000) return formatter.format(Math.round(diffMs / 1000), "second");
  if (absMs < 3_600_000)
    return formatter.format(Math.round(diffMs / 60_000), "minute");
  if (absMs < 86_400_000)
    return formatter.format(Math.round(diffMs / 3_600_000), "hour");
  if (absMs < 2_592_000_000)
    return formatter.format(Math.round(diffMs / 86_400_000), "day");
  if (absMs < 31_536_000_000)
    return formatter.format(
      Math.round(diffMs / 2_592_000_000),
      "month",
    );
  return formatter.format(Math.round(diffMs / 31_536_000_000), "year");
}

/**
 * Returns the number of full days remaining until 00:00 on the 1st of the
 * next month according to Vietnam time (UTC+7). Used as the countdown until
 * the streak saver resets.
 * @returns the number of remaining days, e.g. 17 when today is the 15th.
 */
export function getDaysUntilNextMonthInVietnam(): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = Number(parts.find((p) => p.type === "year")?.value);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);

  const today = Date.UTC(year, month - 1, day);
  const nextMonth = Date.UTC(year, month, 1);
  return Math.round((nextMonth - today) / 86_400_000);
}
