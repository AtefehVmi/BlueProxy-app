"use client";

import { QUERY_KEYS } from "@/constants/keys";
import PlanCalculateCard from "./PlanCalculateCard";
import { useQuery } from "@tanstack/react-query";
import { getCountries } from "@/services/Api";
import OrderSummary from "../RotatingResidential/OrderSummary";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useFetch from "@/hooks/useFetch";

type Props = {
  min: number;
  pricing: any;
  createProxyOrder: (data: any) => Promise<any>;
};

const ProxyControl: React.FC<Props> = ({ pricing, min, createProxyOrder }) => {
  const { fetch: createOrderFetch } = useFetch(createProxyOrder, false, {
    toastOnError: true,
  });
  const [price, setPrice] = useState<number>(0);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [locationID, setLocationID] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(min);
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
  }, [quantity, packagePrice, setPrice]);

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

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
        <PlanCalculateCard
          durationOptions={durationOptions}
          locationOptions={locationOptions}
          quantity={quantity}
          setQuantity={setQuantity}
          locationID={locationID}
          setLocationID={setLocationID}
          selectedDay={selectedDay}
          setSelectedDay={setSelectedDay}
          selectedDuration={selectedDuration}
          setSelectedDuration={setSelectedDuration}
          setPrice={setPrice}
          className="col-span-8"
        />

        <OrderSummary
          planOnSubmit={onSubmit}
          duration={selectedDuration}
          totalPrice={price}
          className="col-span-4"
        />
      </div>
    </div>
  );
};
export default ProxyControl;
