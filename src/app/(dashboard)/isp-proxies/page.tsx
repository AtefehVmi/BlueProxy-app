"use client";

import HistoryTable from "@/modules/IspProxies/HistoryTable";
import IspHeading from "@/modules/IspProxies/IspHeading";
import ProxyListCard from "@/modules/IspProxies/ProxyListCard";
import PurchaseCard from "@/modules/IspProxies/PurchaseCard";

const IspProxies = () => {
  return (
    <div>
      <IspHeading />
      <div className="flex mt-6 gap-6">
        <PurchaseCard />
        <ProxyListCard />
      </div>
      <HistoryTable className="mt-5" />
    </div>
  );
};
export default IspProxies;
