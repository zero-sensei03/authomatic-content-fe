
const DEFAULT_LOCALE = "en-EN";

const getTimeZone = (): string =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;

export const formatDate = (
  value: string | Date,
  locale = DEFAULT_LOCALE,
): string => {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: getTimeZone(),
  }).format(new Date(value));
};

export const formatTime = (
  value: string | Date,
  locale = DEFAULT_LOCALE,
): string => {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: getTimeZone(),
  }).format(new Date(value));
};

export const formatDateTime = (
  value: string | Date,
  locale = DEFAULT_LOCALE,
): string => {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: getTimeZone(),
  }).format(new Date(value));
};

export const formatRelativeTime = (
  value: string | Date,
  locale = DEFAULT_LOCALE,
): string => {
  const date = new Date(value);

  const diffInSeconds = Math.round(
    (date.getTime() - Date.now()) / 1000,
  );

  const formatter = new Intl.RelativeTimeFormat(locale, {
    numeric: "auto",
  });

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];

  for (const [unit, seconds] of units) {
    if (
      Math.abs(diffInSeconds) >= seconds ||
      unit === "second"
    ) {
      return formatter.format(
        Math.round(diffInSeconds / seconds),
        unit,
      );
    }
  }

  return "";
};

export const getLocalTimeZone = (): string => getTimeZone();
