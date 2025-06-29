import Button from "@/components/Button";
import Modal from "@/components/Modal";
import TextSm from "@/components/Typography/TextSm";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { extendOrder, getProductss } from "@/services/Api";
import { InvoicesProps } from "@/services/models";
import cn from "@/utils/cn";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import PlanCard from "./PlanCard";
import Loader from "@/components/Loader";

interface ModalProps {
  isOpen: boolean;
  handleClose: () => void;
  className?: string;
  type: string;
  data: InvoicesProps;
}

const ExtendConfirmation = ({
  isOpen,
  handleClose,
  type,
  data,
  className,
}: ModalProps) => {
  const queryClient = useQueryClient();
  const [selectedPlan, setSelectedPlan] = useState<any>();
  const [selectedPlanID, setSelectedPlanID] = useState<number | null>(null);

  const { loading: extendLoading, fetch: extendFetch } = useFetch(
    extendOrder,
    false,
    { toastOnError: true }
  );
  const isIspRoute = type === "isp";

  const { data: pricing, isLoading } = useQuery({
    queryKey: isIspRoute ? QUERY_KEYS.ISP_PROXY : QUERY_KEYS.DATACENTER_PROXY,
    queryFn: () => getProductss(),
    select: (response) => {
      return response.find((p: any) =>
        isIspRoute
          ? p.name === "Static Residential"
          : p.name === "Static Datacenter"
      );
    },
  });

  const originalDuration = data.plan?.duration ?? 0;
  const createdAt = new Date(data.created);
  // const originalExpireAt = new Date(
  //   createdAt.getTime() + originalDuration * 86400000
  // );

  useEffect(() => {
    if (pricing) {
      setSelectedPlan(
        pricing?.plans?.find(
          (price: any) => price.duration === originalDuration
        )
      );
      setSelectedPlanID(
        pricing?.plans?.find((price: any) => price.id === data.plan?.id)?.id ??
          null
      );
    }
  }, [pricing, originalDuration, data.plan?.id]);

  const handlePlanChange = (planName: string) => {
    const plan = pricing?.plans?.find((price: any) => price.name === planName);
    setSelectedPlan(plan);
    setSelectedPlanID(plan?.id ?? null);
  };

  const handleConfirm = () => {
    extendFetch(data.id, selectedPlan?.id).then(() => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.INVOICES,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER,
      });
      toast.success("Order Extended!");
      handleClose();
    });
  };

  const selectedDuration = selectedPlan?.duration ?? originalDuration;
  const adjustedExpireAt = new Date(
    createdAt.getTime() + selectedDuration * 86400000
  );

  const newTotalPrice = selectedPlan
    ? (+selectedPlan?.ppu * (data?.quantity ?? 1)).toFixed(2)
    : data.total_amount;

  return (
    <Modal
      isOpen={isOpen}
      handleClose={handleClose}
      className={cn("max-w-sm !p-4", className)}
      hasCloseButton={false}
    >
      <h2 className="font-semibold">Extend Order</h2>

      <div className="w-full h-px border border-[#DADADA52] dark:border-border-dark-200"></div>
      <div className="flex flex-col gap-2">
        {isLoading && <Loader />}
        {pricing?.plans?.map(
          (plan: { name: string; ppu: number; id: number }) => (
            <PlanCard
              key={plan.id}
              day={plan.name}
              price={+plan.ppu}
              isChecked={selectedPlanID === plan.id}
              setSelectedDay={handlePlanChange}
            />
          )
        )}
      </div>
      <div className="z-20 flex flex-col px-6 py-4 pb-8 bg-[#F7F7F8] dark:bg-dark-200 text-foreground rounded relative overflow-hidden">
        <React.Fragment>
          <div className="flex-1">
            <div className="flex justify-between items-center">
              <TextSm className="font-medium text-grey3">Plan</TextSm>
              <TextSm className="font-medium">{selectedPlan?.name}</TextSm>
            </div>
            <div className="flex justify-between items-center mt-2.5">
              <TextSm className="font-medium text-grey3">Quantity</TextSm>
              <TextSm className="font-medium">{data.quantity}</TextSm>
            </div>
            <div className="flex justify-between items-center mt-2.5">
              <TextSm className="font-medium text-grey3">Total Price</TextSm>
              <TextSm className="font-medium">${newTotalPrice}</TextSm>
            </div>
            <div className="flex justify-between items-center mt-2.5">
              <TextSm className="font-medium text-grey3">New Expiration</TextSm>
              <TextSm className="font-medium">
                {adjustedExpireAt.toLocaleDateString()}
              </TextSm>
            </div>
          </div>

          <div className="flex relative justify-between items-center pt-6 mt-7 border-t-2 border-grey7 dark:border-border-dark-300 border-dashed">
            <div className="absolute -top-3 -left-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
            <div className="absolute -top-3 -right-9 w-6 h-6 bg-white dark:bg-dark-300 rounded-full" />
            <TextSm className="font-medium">Total</TextSm>
            <div>
              <TextSm className="font-medium text-lightBlue mt-1 text-right">
                ${newTotalPrice}
              </TextSm>
            </div>
          </div>
        </React.Fragment>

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
      <div className="flex gap-5 w-full mt-5">
        <Button variant="outlined" className="flex-1" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          className="flex-1"
          loading={extendLoading}
          onClick={handleConfirm}
        >
          Continue
        </Button>
      </div>
    </Modal>
  );
};

export default ExtendConfirmation;
