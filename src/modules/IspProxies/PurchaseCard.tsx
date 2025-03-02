/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { getCountries } from "@/services/Api";
import useFetch from "@/hooks/useFetch";
import { toast } from "react-toastify";

interface PurchaseCardProps {
  className?: string;
  pricing: any;
  createProxyOrder: (data: any) => Promise<any>;
}

const durationOptions = [
  { label: "1 Day", value: 1 },
  { label: "30 Days", value: 30 },
  { label: "60 Days", value: 60 },
  { label: "90 Days", value: 90 },
];

const PurchaseCard: React.FC<PurchaseCardProps> = ({
  className,
  pricing,
  createProxyOrder,
}) => {
  const { fetch: createOrderFetch, loading } = useFetch(
    createProxyOrder,
    false,
    {
      toastOnError: true,
    }
  );

  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [couponCode, setCouponCode] = useState<string>("");

  const [price, setPrice] = useState<number>(0);
  const [packagePrice, setPackagePrice] = useState<number>(0);

  const { data: locations } = useQuery({
    queryKey: QUERY_KEYS.LOCATIONS,
    queryFn: () => getCountries(),
  });

  const locationOptions =
    locations?.map((location) => ({
      label: location.name,
      value: location.name,
    })) || [];

  const [submitData, setSubmitData] = useState<any>({
    click: false,
    plan_name: "",
    location_id: locations?.[0]?.iproyal_id ?? null,
  });

  // For calculating the price
  useEffect(() => {
    if (selectedDuration !== null) {
      const selectedPricing = pricing?.find(
        (plan: any) =>
          plan.plan ===
          durationOptions.find((opt) => opt.value === selectedDuration)?.label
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
    if (!selectedLocation) {
      toast.error("Please select a location.");
      return;
    }

    // Update submitData with the latest information before submitting
    setSubmitData((prevData: any) => ({
      ...prevData,
      click: true,
      location_id: selectedLocation,
      qty: quantity,
      coupon: couponCode,
    }));

    try {
      const res = await createOrderFetch(submitData);
      toast.success("Order created successfully!");
      console.log(res);
    } catch (error) {
      console.error("Order creation failed:", error);
      toast.error("Order creation failed.");
    }
  };

  const onCancel = () => {
    setSelectedDuration(null);
    setSelectedLocation("");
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
    <Card className={cn("p-0 w-fit", className)}>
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
          startAdornmentSecondary
          label="Select Quantity"
          className="mt-4 w-full"
          startAdornment="Quantity"
          nextToStartAdronment={true}
          value={quantity}
        />

        <Autocomplete
          onChange={({ value }) => setSelectedLocation(value)}
          options={locationOptions}
          label="Select Region"
          nextToStartAdronment={true}
          startAdornment="Country"
          value={selectedLocation}
          className="mt-4"
        />

        <InputText
          onChange={(e) => setCouponCode(e.target.value)}
          label="Apply Coupon"
          className="mt-4 w-full"
          labelTextNextToLabel="(Optional)"
          startAdornmentSecondary="Code"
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
