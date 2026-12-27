export function localMinute(value) {
  if (!value) return '';
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

export function quizInstant(value, original) {
  // A minute-precision input cannot represent seconds or distinguish repeated DST hours.
  if (original && value === localMinute(original)) return original;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || localMinute(date) !== value) return null;
  return date.toISOString();
}

export function invitationSummary({ sent = 0, failed = 0, duplicates = 0, invalid = 0 }) {
  return `Sent ${sent} · Failed ${failed} · Duplicates ${duplicates} · Invalid ${invalid}`;
}
