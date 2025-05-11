export function getDateDistance(
  date1: string | Date,
  date2: string | Date
): string {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return "Invalid date";

  const msDiff = Math.abs(d1.getTime() - d2.getTime());
  const days = Math.ceil(msDiff / (1000 * 60 * 60 * 24));
  return `${days} Day${days === 1 ? "" : "s"}`;
}
