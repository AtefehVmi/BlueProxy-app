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
import { getUser } from "@/services/Api";
import Loader from "@/components/Loader";

interface StatisticsProps {
  className?: string;
}

const Statistics: React.FC<StatisticsProps> = ({ className }) => {
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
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
        title="Total GB used"
        Icon={ConsumedGBIcon}
        desc="30.21 GB"
      />
      <StatisticsCard title="Total GB left" Icon={LeftGBIcon} desc="204 GB" />
      <StatisticsCard
        title="Response Time"
        Icon={ResponseTimeIcon}
        desc="0.14ms"
      />
    </div>
  );
};
export default Statistics;
