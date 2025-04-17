"use client";

import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React, { useEffect, useState } from "react";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { checkCoupon, getCountries } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";

interface PurchaseCardProps {
  className?: string;
  pricing: any;
  createProxyOrder: (data: any) => Promise<any>;
  min: number;
}

const PurchaseCard: React.FC<PurchaseCardProps> = ({
  className,
  pricing,
  createProxyOrder,
  min,
}) => {
  const { fetch: createOrderFetch, loading } = useFetch(
    createProxyOrder,
    false,
    {
      toastOnError: true,
    }
  );

  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [locationID, setLocationID] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(min);
  const [couponCode, setCouponCode] = useState<string>("");
  const [discount, setDiscount] = useState(0);

  const { fetch: fetchCheckCoupon, loading: checkLoading } = useFetch(
    checkCoupon,
    false
  );

  const handleCouponCheck = () => {
    fetchCheckCoupon(couponCode)
      .then((resp) => {
        setDiscount(resp.discount);
      })
      .catch(() => {
        setDiscount(0);
      });
  };

  const [price, setPrice] = useState<number>(0);
  const [packagePrice, setPackagePrice] = useState<number>(0);

  const { data: locations } = useQuery({
    queryKey: QUERY_KEYS.LOCATIONS,
    queryFn: () => getCountries(),
  });

  const locationOptions =
    locations?.map((location) => ({
      label: location.name,
      value: location.iproyal_id,
    })) || [];

  const durationOptions =
    pricing?.map((plan: any) => ({ label: plan.plan, value: plan.plan })) || [];

  const [submitData, setSubmitData] = useState<any>({
    click: false,
    plan_name: "",
    location_id: locations?.[0]?.iproyal_id ?? null,
  });

  // For calculating the price
  useEffect(() => {
    if (selectedDuration !== null) {
      const selectedPricing = pricing?.find(
        (plan: any) => plan.plan === selectedDuration
      );
      if (selectedPricing) {
        setPackagePrice(Number(selectedPricing.price));
        setSubmitData((prevData: any) => ({
          ...prevData,
          plan_name: selectedPricing.plan,
        }));
      }
    }
  }, [selectedDuration, pricing]);

  useEffect(() => {
    setSubmitData((prevData: any) => ({
      ...prevData,
      qty: quantity,
    }));
    setPrice(quantity * packagePrice);
  }, [quantity, packagePrice]);

  const onSubmit = async () => {
    if (!locationID) {
      toast.error("Please select a location.");
      return;
    }
    const data = {
      ...submitData,
      click: true,
      location_id: locationID,
      qty: quantity,
      coupon: couponCode,
    };

    setSubmitData(data);

    try {
      await createOrderFetch(data);
      toast.success("Order created successfully!");
    } catch (error) {
      console.error("Order creation failed:", error);
      toast.error("Order creation failed.");
    }
  };

  const onCancel = () => {
    setSelectedDuration(null);
    setLocationID(null);
    setQuantity(0);
    setCouponCode("");
    setPrice(0);
    setPackagePrice(0);
    setSubmitData({
      click: false,
      plan_name: "",
      location_id: locations?.[0]?.iproyal_id ?? null,
    });
  };

  return (
    <Card className={cn("p-0 w-full md:w-fit", className)}>
      <div className="p-3">
        <TextXs>Purchase</TextXs>
        <TextSm className="text-textLightGrey pb-3 border-b border-dashed border-grey7">
          You are still able to use your previous active plans.
        </TextSm>

        <Autocomplete
          nextToStartAdronment={true}
          onChange={({ value }) => setSelectedDuration(value)}
          options={durationOptions}
          label="Choose Duration"
          startAdornment="Duration"
          value={selectedDuration}
          className="mt-3"
        />

        <InputText
          onChange={(e) => setQuantity(Number(e.target.value))}
          label="Select Quantity"
          className="mt-4 w-full"
          startAdornment="Quantity"
          nextToStartAdronment={true}
          value={quantity}
        />

        <Autocomplete
          onChange={({ value }) => {
            setLocationID(value);
          }}
          options={locationOptions}
          label="Select Region"
          nextToStartAdronment={true}
          startAdornment="Country"
          value={locationID}
          className="mt-4"
        />

        <InputText
          onChange={(e) => setCouponCode(e.target.value)}
          label="Apply Coupon"
          className="mt-4 w-full"
          labelTextNextToLabel="(Optional)"
          startAdornment="Code"
          nextToStartAdronment={true}
          value={couponCode}
          endAdornment={
            <Button className="py-1" variant="secondary">
              Check
            </Button>
          }
        />
      </div>

      <div
        className={cn(
          "border-t border-borderGrey mt-6",
          "flex items-center justify-between px-3 py-1.5"
        )}
      >
        <div>
          <TextXs className="text-lightBlue">${price.toFixed(2)}</TextXs>
          <TextSm className="text-textLightGrey mt-1.5">Total price</TextSm>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="primaryBig" onClick={onSubmit} disabled={loading}>
            {loading ? "Processing..." : "Purchase"}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default PurchaseCard;
