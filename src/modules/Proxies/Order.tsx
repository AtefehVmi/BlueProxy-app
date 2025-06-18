"use client";

import { QUERY_KEYS } from "@/constants/keys";
import ProxyControl from "./ProxyControl";
import {
  createDatacenterOrder,
  createIspOrder,
  getProductss,
} from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const Order = ({ type }: { type: "isp" | "datacenter" }) => {
  const isIspRoute = type === "isp";

  const { data: pricing } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: () => getProductss(),
    select: (response) => {
      const products = response.data;
      return products.find((p: any) =>
        isIspRoute
          ? p.name === "Static Residential"
          : p.name === "Static Datacenter"
      );
    },
  });

  return (
    <ProxyControl
      createProxyOrder={isIspRoute ? createIspOrder : createDatacenterOrder}
      pricing={pricing?.plans}
      productId={isIspRoute ? 9 : 3}
      min={isIspRoute ? 1 : 5}
    />
  );
};
export default Order;
