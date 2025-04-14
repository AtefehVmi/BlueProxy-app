"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import { PackageData } from "@/constants/types";
import useFetch from "@/hooks/useFetch";
import { createPremiumResiOrder } from "@/services/Api";
import cn from "@/utils/cn";
import Image from "next/image";
import BGImage from "public/order-summary-bg.png";
import React, { useState } from "react";
import { toast } from "react-toastify";

interface OrderSummaryProps {
  selectedPackage?: PackageData | null;
  className?: string;
  totalPrice?: number;
  duration?: number | null;
  discount?: number;
  pricePerPlan?: number;
  planOnSubmit?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  className,
  selectedPackage,
  totalPrice,
  discount,
  pricePerPlan,
  duration,
  planOnSubmit,
}) => {
  const { fetch: OrderFetch } = useFetch(createPremiumResiOrder, false, {
    toastOnError: true,
  });
  const [coupon, setCoupon] = useState("");

  const onSubmit = async () => {
    if (!selectedPackage) {
      toast.error("No package selected.");
      return;
    }

    try {
      const payload = {
        bandwidth: selectedPackage.traffic,
        coupon: coupon,
      };

      const res = await OrderFetch(payload);
      console.log(res);
      toast.success("Order created successfully!");
    } catch (error) {
      console.log("Order creation failed:", error);
      toast.error("Order creation failed.");
    }
  };

  const priceAfterDiscount = selectedPackage
    ? selectedPackage.totalPrice -
      (selectedPackage.volumeDiscount * selectedPackage.totalPrice) / 100
    : 0;

  return (
    <Card className={cn("rounded-10 pt-4 pb-7 max-w-fit", className)}>
      <h4 className="text-lg leading-5 font-medium">Order Summary</h4>
      <div className="mt-5 flex gap-3 items-center">
        <InputText
          placeholder="Discount code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <Button variant="secondary" className="whitespace-nowrap">
          Apply Code
        </Button>
      </div>
      <div className="mt-5 relative z-0">
        <Image
          src={BGImage}
          alt=""
          className="absolute -z-10 top-0 left-0 min-h-[274px]"
        />
        <div className="z-20 px-6 py-4 min-h-[250px]">
          {selectedPackage ? (
            <React.Fragment>
              <div className="flex justify-between items-center">
                <TextSm className="font-medium text-grey3">Price</TextSm>
                <TextSm className="font-medium">
                  ${selectedPackage.totalPrice}
                </TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5">
                <TextSm className="font-medium text-grey3">Traffic</TextSm>
                <TextSm className="font-medium">
                  {selectedPackage.traffic} GB
                </TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5">
                <TextSm className="font-medium text-grey3">Price Per GB</TextSm>
                <TextSm className="font-medium">
                  ${selectedPackage.pricePerGB}
                </TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5 pb-7 mb-6 border-b-2 border-grey7 border-dashed">
                <TextSm className="font-medium text-lightBlue">Discount</TextSm>
                <TextSm className="font-medium text-lightBlue">
                  {selectedPackage.volumeDiscount}%
                </TextSm>
              </div>

              <div className="flex justify-between items-center">
                <TextSm className="font-medium">Total</TextSm>
                <div>
                  <p className="text-[10px] leading-3 font-medium text-grey3 text-right line-through">
                    ${selectedPackage.totalPrice}
                  </p>
                  <TextSm className="font-medium text-lightBlue mt-1 text-right">
                    ${priceAfterDiscount}
                  </TextSm>
                </div>
              </div>

              <Button
                onClick={onSubmit}
                className="mt-3 w-full"
                variant="primaryBig"
              >
                Complete Order
              </Button>
            </React.Fragment>
          ) : totalPrice ? (
            <React.Fragment>
              <div className="flex justify-between items-center">
                <TextSm className="font-medium text-grey3">Price</TextSm>
                <TextSm className="font-medium">${totalPrice}</TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5">
                <TextSm className="font-medium text-grey3">Plan</TextSm>
                <TextSm className="font-medium">{duration}</TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5">
                <TextSm className="font-medium text-grey3">
                  Price Per Plan
                </TextSm>
                <TextSm className="font-medium">${pricePerPlan ?? 0}</TextSm>
              </div>

              <div className="flex justify-between items-center mt-2.5 pb-7 mb-6 border-b-2 border-grey7 border-dashed">
                <TextSm className="font-medium text-lightBlue">Discount</TextSm>
                <TextSm className="font-medium text-lightBlue">
                  {discount ?? 0}%
                </TextSm>
              </div>

              <div className="flex justify-between items-center">
                <TextSm className="font-medium">Total</TextSm>
                <div>
                  <p className="text-[10px] leading-3 font-medium text-grey3 text-right line-through">
                    ${totalPrice}
                  </p>
                  <TextSm className="font-medium text-lightBlue mt-1 text-right">
                    ${totalPrice - (discount ?? 0 * totalPrice) / 100}
                  </TextSm>
                </div>
              </div>

              <Button
                onClick={planOnSubmit}
                className="mt-3 w-full"
                variant="primaryBig"
              >
                Complete Order
              </Button>
            </React.Fragment>
          ) : (
            <p>No package selected</p>
          )}
        </div>
      </div>
    </Card>
  );
};
export default OrderSummary;
