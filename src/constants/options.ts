export const portOptions = [
  { label: "HTTPS", value: "https" },
  { label: "SOCKS5", value: "socks5" },
];

export const formatOptions = [
  { label: "hostname:port:username:password", value: "1" },
  {
    label: "hostname:port@username:password",
    value: "2",
  },
  {
    label: "username:password:hostname:port",
    value: "3",
  },
  {
    label: "username:password@hostname:port",
    value: "4",
  },
];
