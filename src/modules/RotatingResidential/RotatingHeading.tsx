"use client";

import Heading from "@/components/Heading";
import TabGroup from "@/components/TabGroup";
import TextXs from "@/components/Typography/TextXs";
import React, { useEffect, useState, useMemo } from "react";
import PurchaseIcon from "public/icons/purchase-icon.svg";
import ProxiesIcon from "public/icons/leftGB-icon.svg";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProducts } from "@/services/Api";
import Loader from "@/components/Loader";
import cn from "@/utils/cn";

type Props = {
  title: string;
  className?: string;
  purchaseUrl: string;
  proxiesUrl: string;
  type: "isp" | "datacenter" | "premium_residential";
};

const RotatingHeading: React.FC<Props> = ({
  title,
  purchaseUrl,
  proxiesUrl,
  type,
  className,
}) => {
  const [activeTab, setActiveTab] = useState({
    id: "purchase",
    header: "Purchase",
    icon: PurchaseIcon,
    url: purchaseUrl,
  });
  const pathname = usePathname();

  const { data: packages, isLoading: packagesLoading } = useQuery({
    queryKey: [...QUERY_KEYS.PACKAGES, type],
    queryFn: () => getProducts(),
    select: (data: any) => {
      return data?.[type] || [];
    },
  });

  const tabs = useMemo(
    () => [
      {
        id: "purchase",
        header: "Purchase",
        icon: PurchaseIcon,
        url: purchaseUrl,
      },
      {
        id: "proxies",
        header: "Proxies",
        icon: ProxiesIcon,
        url: proxiesUrl,
      },
    ],
    [purchaseUrl, proxiesUrl] // dependencies of useMemo
  );

  useEffect(() => {
    const activeTab = tabs.find((tab) => pathname.includes(tab.url));
    if (activeTab) {
      setActiveTab(activeTab);
    }
  }, [pathname, tabs]);

  return (
    <div
      className={cn(
        "flex flex-col 1420:flex-row items-start justify-between",
        className
      )}
    >
      <div className="mb-5 1420:mb-0 w-full lg:w-auto">
        <div className="lg:flex gap-2 items-center hidden">
          <h1 className="whitespace-nowrap text-sm">{title}</h1>
          {type === "premium_residential" && (
            <div
              className={cn(
                "flex whitespace-nowrap items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1",
                "dark:border-border-dark-200"
              )}
            >
              <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
              <TextXs>
                {packagesLoading ? <Loader /> : packages?.available_gb ?? 0} GB
                Remaining
              </TextXs>
            </div>
          )}
        </div>
        <TabGroup
          className="lg:mt-5"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={tabs}
        />
      </div>
      <Heading className="hidden lg:flex" />
    </div>
  );
};

export default RotatingHeading;
