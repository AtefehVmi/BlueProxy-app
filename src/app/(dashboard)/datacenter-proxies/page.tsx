"use client";

import { QUERY_KEYS } from "@/constants/keys";
import HistoryTable from "@/modules/IspProxies/HistoryTable";
import ProxyHeading from "@/modules/IspProxies/ProxyHeading";
import ProxyListCard from "@/modules/IspProxies/ProxyListCard";
import PurchaseCard from "@/modules/IspProxies/PurchaseCard";
import { createDatacenterOrder, getDatacenterPricing } from "@/services/Api";
import { useQuery } from "@tanstack/react-query";

const DatacenterProxies = () => {
  const { data: pricing } = useQuery({
    queryKey: QUERY_KEYS.ISP_PROXY,
    queryFn: () => getDatacenterPricing(),
  });
  console.log(pricing, "datacenter");

  return (
    <div>
      <ProxyHeading title="Datacenter Proxies" />
      <div className="flex mt-6 gap-6">
        <PurchaseCard
          createProxyOrder={createDatacenterOrder}
          pricing={pricing}
        />
        <ProxyListCard />
      </div>
      <HistoryTable className="mt-5" />
    </div>
  );
};
export default DatacenterProxies;
