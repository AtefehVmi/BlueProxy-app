"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { PackageData } from "@/constants/types";
import cn from "@/utils/cn";
import { getDiscountNumber } from "@/utils/volumeDiscount";
import React, { useState } from "react";
import { toast } from "react-toastify";

interface CustomPlanProps {
  className?: string;
  pricePerGB: number;
  onSelectCustomPlan: (data: PackageData) => void;
}

const CustomPlan: React.FC<CustomPlanProps> = ({
  className,
  pricePerGB,
  onSelectCustomPlan,
}) => {
  const [gbAmount, setGbAmount] = useState("");

  const handleCalculate = (e: React.SyntheticEvent) => {
    e?.preventDefault();
    let gb = parseFloat(gbAmount);
    if (!isNaN(gb) && gb > 0) {
      if (gb > 2000) {
        setGbAmount("2000");
        gb = 2000;
        toast.error("Can't purchase more than 2,000 Gigabytes.");
      }
      const discount = getDiscountNumber(gb);
      console.log(pricePerGB, discount);

      const discountedPricePerGB = pricePerGB * (1 - discount / 100);
      const calculatedTotal = gb * discountedPricePerGB;

      onSelectCustomPlan({
        traffic: gb,
        volumeDiscount: discount,
        pricePerGB: discountedPricePerGB,
        totalPrice: +calculatedTotal.toFixed(2),
        action: "Custom Plan",
      });
    }
  };

  return (
    <Card className={cn(className)}>
      <div className="flex justify-between items-center">
        <TextSm className="font-medium">Custom plan calculator</TextSm>
        <TextXs className="font-medium text-grey3">
          Get instant pricing for any traffic volume
        </TextXs>
      </div>
      <form onSubmit={handleCalculate} autoComplete="off">
        <div className="flex flex-col md:flex-row gap-3 mt-5 w-full">
          <InputText
            placeholder="Enter GB Amount"
            endAdornment="GB"
            max={2000}
            maxLength={5}
            className="w-full"
            type="number"
            value={gbAmount}
            onChange={(e) => {
              setGbAmount(e.target.value);
            }}
          />
          <Button onClick={handleCalculate} className="px-8">
            Calculate
          </Button>
        </div>
      </form>
    </Card>
  );
};
export default CustomPlan;
