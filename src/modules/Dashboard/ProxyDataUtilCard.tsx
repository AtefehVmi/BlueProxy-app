"use client";

import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import TotalSpendIcon from "public/icons/spend-icon.svg";
import PieChart from "./PieChart";
import TextSm from "@/components/Typography/TextSm";

const ProxyDataUtilCard = () => {
  return (
    <div className="rounded-lg border border-borderGrey shadow-card-shadow p-4 w-full h-[20rem]">
      <div className="flex justify-between items-center">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey">Proxy Data Utilization</TextXs>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <TextSm>$10,850</TextSm>
          <div className="gap-1 flex items-center justify-end">
            <TotalSpendIcon />
            <TextXs className="text-grey3">Total Spend</TextXs>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-lightGrey mt-5"></div>

      <div className="mt-5">
        <PieChart data={[]} />
      </div>
    </div>
  );
};
export default ProxyDataUtilCard;
