"use client";

import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import {
  getIspPricing,
  getDatacenterPricing,
  createDatacenterOrder,
  createIspOrder,
} from "@/services/Api";
import HistoryTable from "./HistoryTable";
import ProxyListCard from "./ProxyListCard";
import PurchaseCard from "./PurchaseCard";

const ProxyControlPanel = () => {
  const pathname = usePathname();

  const isIspRoute = pathname.includes("isp-proxies");

  const { data: pricing } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: isIspRoute ? getIspPricing : getDatacenterPricing,
  });
  console.log(pricing);

  return (
    <div>
      <div className="flex mt-6 gap-6">
        <PurchaseCard
          min={isIspRoute ? 1 : 5}
          createProxyOrder={isIspRoute ? createIspOrder : createDatacenterOrder}
          pricing={pricing}
        />
        <ProxyListCard />
      </div>
      <HistoryTable className="mt-5" />
    </div>
  );
};

export default ProxyControlPanel;
