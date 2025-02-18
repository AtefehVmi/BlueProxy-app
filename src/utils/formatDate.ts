export const formatLastLoginDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short", // "Fri"
    month: "short", // "Dec"
    day: "numeric", // "27"
  });
};
