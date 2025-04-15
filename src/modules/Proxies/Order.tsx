"use client";

import { QUERY_KEYS } from "@/constants/keys";
import ProxyControl from "./ProxyControl";
import {
  createDatacenterOrder,
  createIspOrder,
  getDatacenterPricing,
  getIspPricing,
} from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const Order = ({ type }: { type: "isp" | "datacenter" }) => {
  const isIspRoute = type === "isp";

  const { data: pricing } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: isIspRoute ? getIspPricing : getDatacenterPricing,
  });

  console.log(pricing);
  return (
    <ProxyControl
      createProxyOrder={isIspRoute ? createIspOrder : createDatacenterOrder}
      pricing={pricing}
      min={isIspRoute ? 1 : 5}
    />
  );
};
export default Order;
