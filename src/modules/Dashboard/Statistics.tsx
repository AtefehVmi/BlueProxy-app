"use client";

import StatisticsCard from "./StatisticsCard";
import ConsumedGBIcon from "public/icons/consumedGB-icon.svg";
import LeftGBIcon from "public/icons/leftGB-icon.svg";
import ResponseTimeIcon from "public/icons/resTime-icon.svg";
import BalanceIcon from "public/icons/balance-icon.svg";
import cn from "@/utils/cn";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUsage, getUsedGb, getUser } from "@/services/Api";
import Loader from "@/components/Loader";

interface StatisticsProps {
  className?: string;
  activeFilter: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { data: usedGb, isLoading: usedGbLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USED_GB],
    queryFn: () => getUsedGb(),
  });

  const { data: usage, isLoading: usageLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USAGE],
    queryFn: () => getUsage(),
  });

  return (
    <div
      className={cn(
        "flex flex-wrap 1900:flex-nowrap items-center gap-3 1700:gap-5",
        className
      )}
    >
      <StatisticsCard
        includeButton
        Icon={BalanceIcon}
        title="Balance"
        balance={isLoading ? <Loader /> : data?.balance ?? 0}
      />
      <StatisticsCard
        title="Total GB consumed"
        Icon={ConsumedGBIcon}
        desc={
          usedGbLoading ? <Loader /> : `${usedGb?.usedTraffic?.toFixed(2)} GB`
        }
      />
      <StatisticsCard
        title="Total GB left"
        Icon={LeftGBIcon}
        desc={
          usedGbLoading ? <Loader /> : `${usedGb?.availableTraffic ?? 0} GB`
        }
      />
      <StatisticsCard
        title="Total Requests"
        Icon={ResponseTimeIcon}
        desc={
          usageLoading ? (
            <Loader />
          ) : (
            `${usage?.total_requests?.toLocaleString() ?? 0}`
          )
        }
      />
    </div>
  );
};
export default Statistics;
