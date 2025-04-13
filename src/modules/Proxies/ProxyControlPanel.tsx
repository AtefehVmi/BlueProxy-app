"use client";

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

const ProxyControlPanel = ({ type }: { type: "isp" | "datacenter" }) => {
  const isIspRoute = type === "isp";

  const { data: pricing } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: isIspRoute ? getIspPricing : getDatacenterPricing,
  });

  return (
    <div>
      <div className="flex flex-col lg:flex-row mt-6 gap-6">
        <PurchaseCard
          min={isIspRoute ? 1 : 5}
          createProxyOrder={isIspRoute ? createIspOrder : createDatacenterOrder}
          pricing={pricing}
        />
        <ProxyListCard type={type} />
      </div>
      <HistoryTable className="mt-5" type={type} />
    </div>
  );
};

export default ProxyControlPanel;
