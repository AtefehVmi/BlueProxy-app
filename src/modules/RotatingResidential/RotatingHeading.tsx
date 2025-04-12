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

type Props = {
  title: string;
  purchaseUrl: string;
  proxiesUrl: string;
};

const RotatingHeading: React.FC<Props> = ({
  title,
  purchaseUrl,
  proxiesUrl,
}) => {
  const [activeTab, setActiveTab] = useState({
    id: "purchase",
    header: "Purchase",
    icon: PurchaseIcon,
    url: purchaseUrl,
  });
  const pathname = usePathname();

  const { data: packages, isLoading: packagesLoading } = useQuery({
    queryKey: QUERY_KEYS.PACKAGES,
    queryFn: () => getProducts(),
  });

  // Memoize tabs array to prevent re-creation on every render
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
  }, [pathname, tabs]); // tabs is now stable due to useMemo

  return (
    <div className="flex flex-col 1420:flex-row items-start justify-between">
      <div className="mb-5 1420:mb-0">
        <div className="flex gap-2 items-center">
          <h1 className="whitespace-nowrap">{title}</h1>
          <div className="flex whitespace-nowrap items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1">
            <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
            <TextXs>
              {packagesLoading ? (
                <Loader />
              ) : (
                packages?.premium_residential?.available_gb
              )}{" "}
              GB Remaining
            </TextXs>
          </div>
        </div>
        <TabGroup
          className="mt-5"
          activeTab={activeTab}
          onTabChange={setActiveTab}
          tabs={tabs}
        />
      </div>
      <Heading />
    </div>
  );
};

export default RotatingHeading;
