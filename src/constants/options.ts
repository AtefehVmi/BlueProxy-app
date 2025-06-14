export const portOptions = [
  { label: "HTTPS", value: "http|https" },
  { label: "SOCKS5", value: "socks5" },
];

export const formatOptions = [
  {
    label: "{hostname}:{port}:{username}:{password}",
    value: "{hostname}:{port}:{username}:{password}",
  },
  {
    label: "{username}:{password}@{hostname}:{port}",
    value: "{username}:{password}@{hostname}:{port}",
  },
  {
    label: "{username}:{password}:{hostname}:{port}",
    value: "{username}:{password}:{hostname}:{port}",
  },
];
