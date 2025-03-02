"use client";

import { QUERY_KEYS } from "@/constants/keys";
import HistoryTable from "@/modules/IspProxies/HistoryTable";
import ProxyHeading from "@/modules/IspProxies/ProxyHeading";
import ProxyListCard from "@/modules/IspProxies/ProxyListCard";
import PurchaseCard from "@/modules/IspProxies/PurchaseCard";
import { createIspOrder, getIspPricing } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const IspProxies = () => {
  const { data: pricing } = useQuery({
    queryKey: QUERY_KEYS.ISP_PROXY,
    queryFn: () => getIspPricing(),
  });
  console.log(pricing);

  return (
    <div>
      <ProxyHeading title="ISP Proxies" />
      <div className="flex mt-6 gap-6">
        <PurchaseCard createProxyOrder={createIspOrder} pricing={pricing} />
        <ProxyListCard />
      </div>
      <HistoryTable className="mt-5" />
    </div>
  );
};
export default IspProxies;
