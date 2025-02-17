"use client";

import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import AreaCharts from "./AreaCharts";

const DataUsageCard = () => {
  return (
    <Card className="h-[23.94rem] w-full">
      <div className="flex justify-between items-center">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey">Proxy Data Utilization</TextXs>
        </div>
      </div>

      <div className="mt-5">
        <AreaCharts data={[]} />
      </div>
    </Card>
  );
};
export default DataUsageCard;
