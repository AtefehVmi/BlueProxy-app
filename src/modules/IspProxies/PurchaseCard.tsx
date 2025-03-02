"use client";

import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React, { useState } from "react";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import Button from "@/components/Button";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getCountries } from "@/services/Api";

interface PurchaseCardProps {
  className?: string;
}

const durationOptions = [
  { label: "1 Day", value: 1 },
  { label: "30 Days", value: 30 },
  { label: "60 Days", value: 60 },
  { label: "90 Days", value: 90 },
];

const PurchaseCard: React.FC<PurchaseCardProps> = ({ className }) => {
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [couponCode, setCouponCode] = useState<string>("");

  const { data: locations } = useQuery({
    queryKey: QUERY_KEYS.LOCATIONS,
    queryFn: () => getCountries(),
  });
  const locationOptions =
    locations?.map((location) => ({
      label: location.name,
      value: location.name,
    })) || [];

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
          <TextXs className="text-lightBlue">$350</TextXs>
          <TextSm className="text-textLightGrey mt-1.5">Total price</TextSm>
        </div>

        <div className="flex gap-2">
          <Button variant="secondary">Cancel</Button>
          <Button variant="primaryBig">Purchase</Button>
        </div>
      </div>
    </Card>
  );
};

export default PurchaseCard;
