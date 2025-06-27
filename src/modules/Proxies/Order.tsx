"use client";

import { QUERY_KEYS } from "@/constants/keys";
import ProxyControl from "./ProxyControl";
import { createOrder, getProductss } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";
import { PRODUCTS } from "@/constants/products";

const Order = ({ type }: { type: "isp" | "datacenter" }) => {
  const isIspRoute = type === "isp";

  const { data: pricing } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: () => getProductss(),
    select: (response) => {
      const products = response;
      return products.find((p: any) =>
        isIspRoute ? p.id === PRODUCTS.ISP : p.id === PRODUCTS.DATACENTER
      );
    },
  });

  return (
    <ProxyControl
      createProxyOrder={createOrder}
      pricing={pricing?.plans}
      productId={isIspRoute ? PRODUCTS.ISP : PRODUCTS.DATACENTER}
      min={isIspRoute ? 1 : 5}
    />
  );
};
export default Order;
