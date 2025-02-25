"use client";

import { useState } from "react";
import OrderSummary from "./OrderSummary";
import PackageSelection from "./PackageSelection";
import { PackageData } from "@/constants/types";

const Order = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>(
    null
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[calc(100%_-_488px)_488px] mt-10 gap-6">
      <PackageSelection
        selectedPackage={selectedPackage}
        onSelectPackage={setSelectedPackage}
      />
      <OrderSummary selectedPackage={selectedPackage} className="h-fit" />
    </div>
  );
};
export default Order;
