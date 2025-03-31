"use client";

import Heading from "@/components/Heading";
import TabGroup from "@/components/TabGroup";
import TextXs from "@/components/Typography/TextXs";
import { useEffect, useState } from "react";
import PurchaseIcon from "public/icons/purchase-icon.svg";
import ProxiesIcon from "public/icons/leftGB-icon.svg";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getProducts } from "@/services/Api";
import Loader from "@/components/Loader";

const tabs = [
  {
    id: "purchase",
    header: "Purchase",
    icon: PurchaseIcon,
    url: "/rotating-residential/purchase",
  },
  {
    id: "proxies",
    header: "Proxies",
    icon: ProxiesIcon,
    url: "/rotating-residential/proxies",
  },
];

const RotatingHeading = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const pathname = usePathname();

  const { data: packages, isLoading: packagesLoading } = useQuery({
    queryKey: QUERY_KEYS.PACKAGES,
    queryFn: () => getProducts(),
  });

  useEffect(() => {
    const activeTab = tabs.find((tab) => pathname.includes(tab.url));
    if (activeTab) {
      setActiveTab(activeTab);
    }
  }, [pathname]);

  return (
    <div className="flex flex-col 1420:flex-row items-start justify-between">
      <div className="mb-5 1420:mb-0">
        <div className="flex gap-2 items-center">
          <h1 className="whitespace-nowrap">Residential Proxies</h1>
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
