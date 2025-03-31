export const QUERY_KEYS = {
  USER: ["User"],
  PACKAGES: ["packages"],
  LOCATIONS: ["locations"],
  PREMIUM_RESI: ["premium-resi"],
  ISP_PROXY: ["isp-proxy"],
  DATACENTER_PROXY: ["datacenter-proxy"],
  INVOICES: ["invoices"],
  GENERATOR: (type: string, id: number) => ["generator", type, id],
  RESIDENTIAL_COUNTRIES: ["countries"],
  RESIDENTIAL_GENERATOR: ["residential-generator"],
};
