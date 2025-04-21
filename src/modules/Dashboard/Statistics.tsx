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
import {
  getProducts,
  getResTime,
  getUsagePercent,
  getUsedGb,
  getUser,
} from "@/services/Api";
import Loader from "@/components/Loader";

interface StatisticsProps {
  className?: string;
  activeFilter: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className, activeFilter }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { data: usedGb, isLoading: usedGbLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USED_GB, activeFilter],
    queryFn: () => getUsedGb(activeFilter),
  });

  const { data: resTime, isLoading: resTimeLoading } = useQuery({
    queryKey: [...QUERY_KEYS.RES_TIME, activeFilter],
    queryFn: () => getResTime(activeFilter),
  });

  const { data: usedPercent, isLoading: usedPercentLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USED_PERCENT, activeFilter],
    queryFn: () => getUsagePercent(activeFilter),
  });

  const { data: packages, isLoading: packagesLoading } = useQuery({
    queryKey: QUERY_KEYS.PACKAGES,
    queryFn: () => getProducts(),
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
        balance={isLoading ? <Loader /> : data?.user.balance ?? 0}
      />
      <StatisticsCard
        title="Total GB consumed"
        Icon={ConsumedGBIcon}
        desc={
          usedGbLoading ? (
            <Loader />
          ) : (
            `${((usedGb?.total_bytes ?? 0) / 1024 ** 3).toFixed(2)} GB`
          )
        }
        tag={usedPercentLoading ? <Loader /> : `${usedPercent?.percent ?? 0}%`}
      />
      <StatisticsCard
        title="Total GB left"
        Icon={LeftGBIcon}
        desc={
          packagesLoading ? (
            <Loader />
          ) : (
            `${packages?.premium_residential?.available_gb ?? 0} GB`
          )
        }
      />
      <StatisticsCard
        title="Average Response Time"
        Icon={ResponseTimeIcon}
        desc={resTimeLoading ? <Loader /> : `${resTime?.res_time ?? 0} ms`}
      />
    </div>
  );
};
export default Statistics;
