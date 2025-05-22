"use client";

import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import AreaCharts from "./AreaCharts";
import React from "react";
import cn from "@/utils/cn";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUsageChange } from "@/services/Api";

type Props = {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  filterData: string[];
};

const DataUsageCard: React.FC<Props> = ({
  activeFilter,
  setActiveFilter,
  filterData,
}) => {
  const { data, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USAGE_CHANGE, activeFilter],
    queryFn: () => getUsageChange(activeFilter),
  });

  return (
    <Card className="h-[23.94rem] w-full">
      <div className="flex flex-col 1420:flex-row justify-between gap-2 items-start">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey whitespace-nowrap">
            Data Usage
          </TextXs>
        </div>
        <div className="bg-grey2 dark:bg-dark-200 p-1 rounded-lg flex gap-3 overflow-auto">
          {filterData.map((filter) => (
            <button
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "flex-1",
                activeFilter === filter
                  ? "bg-white rounded-md dark:bg-dark text-foreground shadow-filter dark:shadow-filter-dark"
                  : "bg-transparent text-textLightGrey hover:bg-dark/30"
              )}
            >
              <TextXs
                className={cn(
                  "w-full text-center px-3.5 py-1.5 cursor-pointer"
                )}
                key={filter}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </TextXs>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <AreaCharts
          isLoading={isLoading}
          data={data?.usage}
          span={data?.span ?? "month"}
        />
      </div>
    </Card>
  );
};
export default DataUsageCard;
