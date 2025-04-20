"use client";

import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import AreaCharts from "./AreaCharts";
import { useState } from "react";
import cn from "@/utils/cn";

const filterData: string[] = ["Hours", "Daily", "Monthly", "Weekly"];

const DataUsageCard = () => {
  const [activeFilter, setActiveFilter] = useState<string>("Daily");

  return (
    <Card className="h-[23.94rem] w-full">
      <div className="flex justify-between gap-2 items-start">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey whitespace-nowrap">
            Data Usage
          </TextXs>
        </div>

        <div className="bg-grey2 dark:bg-dark-200 p-1 rounded-lg flex gap-3 overflow-auto">
          {filterData.map((filter) => (
            <TextXs
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-3.5 py-1.5 rounded-md cursor-pointer",
                activeFilter === filter
                  ? "bg-white dark:bg-dark text-foreground shadow-filter dark:shadow-filter-dark"
                  : "bg-transparent text-textLightGrey"
              )}
              key={filter}
            >
              {filter}
            </TextXs>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <AreaCharts data={[]} />
      </div>
    </Card>
  );
};
export default DataUsageCard;
