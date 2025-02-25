"use client";

import Heading from "@/components/Heading";
import TabGroup from "@/components/TabGroup";
import TextXs from "@/components/Typography/TextXs";
import { useState } from "react";
import PurchaseIcon from "public/icons/purchase-icon.svg";
import ProxiesIcon from "public/icons/leftGB-icon.svg";

const tabs = [
  { id: 1, header: "Purchase", icon: PurchaseIcon },
  { id: 2, header: "Proxies", icon: ProxiesIcon },
];

const RotatingHeading = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div className="flex flex-col 1420:flex-row items-start justify-between">
      <div className="mb-5 1420:mb-0">
        <div className="flex gap-2 items-center">
          <h1 className="whitespace-nowrap">Residential Proxies</h1>
          <div className="flex whitespace-nowrap items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1">
            <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
            <TextXs>
              30.21 <span className="text-grey">/ 204 GB Remaining</span>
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
