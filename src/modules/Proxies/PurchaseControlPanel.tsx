"use client";

import HistoryTable from "./HistoryTable";
import ProxyListCard from "./ProxyListCard";

const PurchaseControlPanel = ({ type }: { type: "isp" | "datacenter" }) => {
  return (
    <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
      <HistoryTable type={type} className="col-span-8" />
      <ProxyListCard
        type={type}
        className="col-span-4"
        AutoCompleteDisplay={false}
      />
    </div>
  );
};
export default PurchaseControlPanel;
