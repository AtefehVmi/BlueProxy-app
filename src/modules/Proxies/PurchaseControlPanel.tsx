"use client";

import HistoryTable from "./HistoryTable";
import ProxyListCard from "./ProxyListCard";

const PurchaseControlPanel = ({ type }: { type: "isp" | "datacenter" }) => {
  return (
    <div className="mt-5 grid grid-cols-1 xl:grid-cols-24 gap-5 xl:gap-3 flex-1">
      <HistoryTable type={type} className="xl:col-span-17" />
      <ProxyListCard
        type={type}
        className="xl:col-span-7"
        AutoCompleteDisplay={false}
      />
    </div>
  );
};
export default PurchaseControlPanel;
