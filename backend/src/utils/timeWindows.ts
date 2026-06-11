export function getTrendWindows(
  minutes: number
): { currentFrom: Date; previousFrom: Date; previousTo: Date } {
  const now = new Date();

  const currentFrom = new Date(
    now.getTime() - minutes * 60 * 1000
  );

  const previousTo = currentFrom;

  const previousFrom = new Date(
    previousTo.getTime() - minutes * 60 * 1000
  );

  return {
    currentFrom,
    previousFrom,
    previousTo,
  };
}
