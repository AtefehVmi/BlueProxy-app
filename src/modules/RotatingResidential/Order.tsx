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
    <div className="grid grid-cols-12 mt-10 gap-6">
      <PackageSelection
        selectedPackage={selectedPackage}
        onSelectPackage={setSelectedPackage}
        className="col-span-12 xl:col-span-8"
      />
      <OrderSummary
        type="residential"
        selectedPackage={selectedPackage}
        className="col-span-12 xl:col-span-4 h-fit"
      />
    </div>
  );
};
export default Order;
