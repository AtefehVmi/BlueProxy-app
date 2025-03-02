"use client";

import { QUERY_KEYS } from "@/constants/keys";
import HistoryTable from "@/modules/IspProxies/HistoryTable";
import IspHeading from "@/modules/IspProxies/IspHeading";
import ProxyListCard from "@/modules/IspProxies/ProxyListCard";
import PurchaseCard from "@/modules/IspProxies/PurchaseCard";
import { getIspPricing } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const IspProxies = () => {
  const { data: pricing } = useQuery({
    queryKey: QUERY_KEYS.ISP_PROXY,
    queryFn: () => getIspPricing(),
  });
  console.log(pricing);

  return (
    <div>
      <IspHeading />
      <div className="flex mt-6 gap-6">
        <PurchaseCard pricing={pricing} />
        <ProxyListCard />
      </div>
      <HistoryTable className="mt-5" />
    </div>
  );
};
export default IspProxies;
