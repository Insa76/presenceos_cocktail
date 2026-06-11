export function parseWindowToDate(window: string): Date {
  const now = new Date();

  const match = window.match(/^(\d+)(m|h)$/);
  if (!match) return new Date(now.getTime() - 15 * 60 * 1000);

  const value = Number(match[1]);
  const unit = match[2];

  const ms =
    unit === "m"
      ? value * 60 * 1000
      : value * 60 * 60 * 1000;

  return new Date(now.getTime() - ms);
}
