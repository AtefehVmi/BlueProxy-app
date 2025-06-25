"use client";

import { QUERY_KEYS } from "@/constants/keys";
import PlanCalculateCard from "./PlanCalculateCard";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getCountriesNew } from "@/services/Api";
import OrderSummary from "../RotatingResidential/OrderSummary";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useFetch from "@/hooks/useFetch";
import { useRouter } from "next/navigation";

type Props = {
  productId: number;
  min: number;
  pricing: any;
  createProxyOrder: (data: any) => Promise<any>;
};

const ProxyControl: React.FC<Props> = ({
  productId,
  pricing,
  min,
  createProxyOrder,
}) => {
  const { fetch: createOrderFetch, loading: createLoading } = useFetch(
    createProxyOrder,
    false,
    {
      toastOnError: true,
    }
  );
  const [price, setPrice] = useState<number>(0);
  const [selectedPlanID, setSelectedPlanID] = useState<number | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [locationID, setLocationID] = useState<number | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);
  const [coupon, setCoupon] = useState<string | null>("");
  const [quantity, setQuantity] = useState<number>(min);

  const router = useRouter();

  const { data: location } = useQuery({
    queryKey: [...QUERY_KEYS.LOCATIONS, productId],
    queryFn: () => getCountriesNew(productId),
  });
  console.log(location);

  useEffect(() => {
    if (Array.isArray(pricing)) {
      setSelectedPlan(pricing[0]);
      setSelectedPlanID(pricing[0].id);
    }
  }, [pricing]);

  const queryClient = useQueryClient();

  const locationOptions =
    location?.data?.locations
      ?.filter((location) => !location.out_of_stock)
      .map((location) => ({
        label: location.name,
        value: location.id,
      })) || [];

  useEffect(() => {
    const plan = pricing?.find((plan: any) => plan.id === selectedPlanID);
    if (plan) {
      setSelectedPlan(plan);
    }
  }, [selectedPlanID, pricing]);

  useEffect(() => {
    if (selectedPlan) {
      setPrice(quantity * Number(selectedPlan.ppu));
    }
  }, [quantity, selectedPlan]);

  const onSubmit = async () => {
    if (!locationID || !selectedPlan) {
      toast.error("Please select both a location and a plan.");
      return;
    }

    const data = {
      plan: selectedPlan.id,
      product: productId,
      location: locationID,
      country: locationName,
      quantity: quantity,
      coupon: coupon,
    };

    try {
      await createOrderFetch(data);
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.INVOICES,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.PACKAGES,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER,
      });
      toast.success("Order created! You are being redirected...");
      router.push("./proxies");
    } catch (error) {
      console.error("Order creation failed:", error);
    }
  };

  return (
    <div className="h-full">
      <div className="grid grid-cols-12 gap-6 mt-10">
        <PlanCalculateCard
          locationList={location?.data?.locations || []}
          pricing={pricing}
          locationOptions={locationOptions}
          quantity={quantity}
          setQuantity={setQuantity}
          locationID={locationID}
          setLocationID={setLocationID}
          setLocationName={setLocationName}
          selectedPlanID={selectedPlanID}
          setSelectedPlanID={setSelectedPlanID}
          setPrice={setPrice}
          className="col-span-12 xl:col-span-8 h-fit"
        />

        <OrderSummary
          pricing={selectedPlan}
          quantity={quantity}
          type="static"
          planOnSubmit={onSubmit}
          submitLoading={createLoading}
          setCouponCode={setCoupon}
          totalPrice={price}
          className="col-span-12 xl:col-span-4 w-full"
        />
      </div>
    </div>
  );
};
export default ProxyControl;
