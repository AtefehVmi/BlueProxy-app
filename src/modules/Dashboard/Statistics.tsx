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
  getUsedGb,
  getUsedPercent,
  getUser,
} from "@/services/Api";
import Loader from "@/components/Loader";

interface StatisticsProps {
  className?: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { data: usedGb, isLoading: usedGbLoading } = useQuery({
    queryKey: QUERY_KEYS.USED_GB,
    queryFn: () => getUsedGb(),
  });

  const { data: resTime, isLoading: resTimeLoading } = useQuery({
    queryKey: QUERY_KEYS.RES_TIME,
    queryFn: () => getResTime(),
  });

  const { data: usedPercent, isLoading: usedPercentLoading } = useQuery({
    queryKey: [...QUERY_KEYS.USED_PERCENT, "month"],
    queryFn: () => getUsedPercent("month"),
  });

  console.log(usedPercent?.percent);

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
        desc={usedGbLoading ? <Loader /> : `${usedGb?.change ?? 0} GB`}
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
        desc={
          resTimeLoading ? (
            <Loader />
          ) : (
            `${resTime?.["average-response-time"] ?? 0} ms`
          )
        }
      />
    </div>
  );
};
export default Statistics;
