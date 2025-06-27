"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import { QUERY_KEYS } from "@/constants/keys";
import { ROUTES } from "@/constants/routes";
import { PackageData } from "@/constants/types";
import useFetch from "@/hooks/useFetch";
import {
  checkCoupon,
  estimateResidentialPricing,
  getPremiumResiPricing,
  purchaseResidential,
} from "@/services/Api";
import cn from "@/utils/cn";
import { getDiscountNumber } from "@/utils/volumeDiscount";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
// import { useTheme } from "next-themes";

interface OrderSummaryProps {
  selectedPackage?: PackageData | null;
  className?: string;
  totalPrice?: number;
  pricing?: any;
  type: "residential" | "static";
  setCouponCode?: any;
  quantity?: number;
  submitLoading?: boolean;
  planOnSubmit?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  className,
  selectedPackage,
  totalPrice,
  setCouponCode,
  submitLoading,
  type,
  quantity,
  pricing,
  planOnSubmit,
}) => {
  const [coupon, setCoupon] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [discount, setDiscount] = useState(
    selectedPackage?.volumeDiscount ?? 0
  );

  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    data: purchaseData,
    loading: purchaseLoading,
    fetch: orderFetch,
  } = useFetch(purchaseResidential, false, { toastOnError: true });

  const { data, isLoading: estimateLoading } = useQuery({
    queryKey: QUERY_KEYS.PREMIUM_RESI,
    queryFn: () => estimateResidentialPricing({ quantity: 1 }),
  });

  const pricePerGB = data ? parseFloat(data.price) : 5;

  const { fetch: fetchCheckCoupon, loading: checkLoading } = useFetch(
    checkCoupon,
    false,
    { toastOnError: true }
  );

  useEffect(() => {
    if (selectedPackage) {
      setDiscount(selectedPackage?.volumeDiscount + couponDiscount);
    }
  }, [selectedPackage]);

  const handleCouponCheck = (e: React.SyntheticEvent) => {
    e.preventDefault();
    const product_id = type === "residential" ? 1 : 2;
    const code = coupon;
    fetchCheckCoupon(code, product_id)
      .then((resp) => {
        if (setCouponCode) {
          setCouponCode(coupon);
        }
        if (type === "residential") {
          let volumeDiscount = 0;
          if (selectedPackage) {
            volumeDiscount = getDiscountNumber(selectedPackage?.traffic);
          }
          setCouponDiscount(resp.discount);
          setDiscount(resp.discount + volumeDiscount);
        } else {
          setCouponDiscount(resp.discount);
          setDiscount(resp.discount);
        }
      })
      .catch(() => {
        let volumeDiscount = 0;
        if (type === "residential") {
          if (selectedPackage) {
            volumeDiscount = getDiscountNumber(selectedPackage?.traffic);
          }
        }
        setDiscount(volumeDiscount);
        setCouponDiscount(0);
      });
  };

  const onSubmit = async () => {
    if (!selectedPackage) {
      toast.error("No package selected.");
      return;
    }

    try {
      const payload = {
        quantity: Number(selectedPackage.traffic),
        coupon: coupon,
      };

      await orderFetch(payload);
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.INVOICES,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.PACKAGES,
      });
      toast.success("Order completed, you are being redirected...");
      router.push(ROUTES.ROTATING_RESIDENTIAL_PROXIES);
    } catch (error) {
      console.log("Order creation failed:", error);
    }
  };

  const priceAfterDiscount = selectedPackage
    ? selectedPackage.totalPrice -
      (couponDiscount * selectedPackage.totalPrice) / 100
    : 0;

  return (
    <Card className={cn("rounded-10 pt-4 pb-7", className)}>
      <h4 className="text-lg leading-5 font-medium">Order Summary</h4>
      <form
        className="mt-5 flex gap-3 items-center"
        onSubmit={handleCouponCheck}
      >
        <InputText
          placeholder="Discount code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          paddingY="py-2"
        />
        <Button
          variant="secondary"
          className="whitespace-nowrap"
          loading={checkLoading}
          type="submit"
        >
          Apply Code
        </Button>
      </form>
      <div className="mt-5 relative z-0">
        <div className="z-20 flex flex-col px-6 py-4 pb-8 min-h-[250px] bg-[#F7F7F8] dark:bg-dark-200 text-foreground rounded relative overflow-hidden">
          {selectedPackage ? (
            <React.Fragment>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <TextSm className="font-medium text-grey3">Traffic</TextSm>
                  <TextSm className="font-medium">
                    {selectedPackage.traffic} GB
                  </TextSm>
                </div>

                <div className="flex justify-between items-center mt-2.5">
                  <TextSm className="font-medium text-grey3">Price</TextSm>
                  <TextSm className="font-medium">
                    ${selectedPackage.totalPrice}
                  </TextSm>
                </div>

                {selectedPackage?.volumeDiscount > 0 && (
                  <div className="flex justify-between items-center mt-2.5">
                    <TextSm className="font-medium text-lightBlue">
                      Volume Discount
                    </TextSm>
                    <TextSm className="font-medium text-lightBlue">
                      {selectedPackage?.volumeDiscount}%
                    </TextSm>
                  </div>
                )}

                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center mt-2.5">
                    <TextSm className="font-medium text-lightBlue">
                      Coupon
                    </TextSm>
                    <TextSm className="font-medium text-lightBlue">
                      {couponDiscount}%
                    </TextSm>
                  </div>
                )}

                <div className="flex justify-between items-center mt-2.5">
                  <TextSm className="font-medium text-grey3">
                    Price Per GB
                  </TextSm>
                  <TextSm className="font-medium">
                    $
                    {(
                      selectedPackage.pricePerGB -
                      (selectedPackage.pricePerGB * couponDiscount) / 100
                    ).toFixed(2)}
                  </TextSm>
                </div>
              </div>
              <div>
                <div className="flex relative justify-between items-center pt-6 mt-7 border-t-2 border-grey7 dark:border-border-dark-300 border-dashed">
                  <div className="absolute -top-3 -left-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
                  <div className="absolute -top-3 -right-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
                  <TextSm className="font-medium">Total</TextSm>
                  <div>
                    {discount > 0 && (
                      <p className="text-[10px] leading-3 font-medium text-grey3 text-right line-through">
                        ${(selectedPackage.traffic * pricePerGB).toFixed(2)}
                      </p>
                    )}
                    <TextSm className="font-medium text-lightBlue mt-1 text-right">
                      ${priceAfterDiscount?.toFixed(2)}
                    </TextSm>
                  </div>
                </div>

                <Button
                  onClick={onSubmit}
                  loading={purchaseLoading}
                  className="mt-3 w-full"
                  variant="primaryBig"
                >
                  Complete Order
                </Button>
              </div>
            </React.Fragment>
          ) : totalPrice ? (
            <React.Fragment>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <TextSm className="font-medium text-grey3">Price</TextSm>
                  <TextSm className="font-medium">${totalPrice}</TextSm>
                </div>

                <div className="flex justify-between items-center mt-2.5">
                  <TextSm className="font-medium text-grey3">Plan</TextSm>
                  <TextSm className="font-medium">{pricing.name}</TextSm>
                </div>

                <div className="flex justify-between items-center mt-2.5">
                  <TextSm className="font-medium text-grey3">Quantity</TextSm>
                  <TextSm className="font-medium">{quantity}</TextSm>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between items-center mt-2.5">
                    <TextSm className="font-medium text-lightBlue">
                      Discount
                    </TextSm>
                    <TextSm className="font-medium text-lightBlue">
                      {discount ?? 0}%
                    </TextSm>
                  </div>
                )}

                <div className="flex justify-between items-center mt-2.5">
                  <TextSm className="font-medium text-grey3">
                    Price Per Plan
                  </TextSm>
                  <TextSm className="font-medium">
                    $
                    {pricing?.ppu
                      ? (
                          pricing.ppu -
                          (pricing.ppu * couponDiscount) / 100
                        ).toFixed(2)
                      : "0.00"}
                  </TextSm>
                </div>
              </div>

              <div className="flex relative justify-between items-center pt-6 mt-7 border-t-2 border-grey7 dark:border-border-dark-300 border-dashed">
                <div className="absolute -top-3 -left-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
                <div className="absolute -top-3 -right-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
                <TextSm className="font-medium">Total</TextSm>
                <div>
                  {discount > 0 && (
                    <p className="text-[10px] leading-3 font-medium text-grey3 text-right line-through">
                      ${totalPrice}
                    </p>
                  )}
                  <TextSm className="font-medium text-lightBlue mt-1 text-right">
                    $
                    {(totalPrice - (discount ?? 0 * totalPrice) / 100).toFixed(
                      2
                    )}
                  </TextSm>
                </div>
              </div>

              <Button
                onClick={planOnSubmit}
                className="mt-3 w-full"
                loading={submitLoading}
                variant="primaryBig"
              >
                Complete Order
              </Button>
            </React.Fragment>
          ) : (
            <p>No package selected</p>
          )}
          <div className="absolute bottom-0 left-0 w-full flex gap-2 justify-between px-5 overflow-visible">
            {Array.from({ length: 13 }).map((_, i) => (
              <div
                key={i}
                className="w-5 h-5 bg-white dark:bg-dark-300 rounded-full"
                style={{ transform: "translateY(50%)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
export default OrderSummary;
