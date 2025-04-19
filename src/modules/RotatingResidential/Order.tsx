"use client";

import { useState } from "react";
import OrderSummary from "./OrderSummary";
import PackageSelection from "./PackageSelection";
import { PackageData } from "@/constants/types";
import { getDiscountNumber } from "@/utils/volumeDiscount";

const Order = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageData | null>({
    traffic: 5,
    volumeDiscount: getDiscountNumber(5),
    pricePerGB: 2.85,
    totalPrice: 14.25,
    action: "Select",
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[calc(100%_-_488px)_488px] mt-10 gap-6">
      <PackageSelection
        selectedPackage={selectedPackage}
        onSelectPackage={setSelectedPackage}
      />
      <OrderSummary
        type="residential"
        selectedPackage={selectedPackage}
        className="h-fit"
      />
    </div>
  );
};
export default Order;
