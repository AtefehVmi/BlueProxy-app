import Button from "@/components/Button";
import Modal from "@/components/Modal";
import TextSm from "@/components/Typography/TextSm";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { extendOrder } from "@/services/Api";
import { InvoicesProps } from "@/services/models";
import cn from "@/utils/cn";
import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import { toast } from "react-toastify";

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

  const { loading: extendLoading, fetch: extendFetch } = useFetch(
    extendOrder,
    false,
    { toastOnError: true }
  );

  const handleConfirm = () => {
    extendFetch(type, data.id).then(() => {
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

  const days = parseInt(data?.days!.split(" ")[0] ?? 0);
  const adjustedExpireAt = !isNaN(days)
    ? new Date(new Date(data.expire_at).getTime() + days * 86400000)
    : new Date(data.expire_at);

  return (
    <Modal
      isOpen={isOpen}
      handleClose={handleClose}
      className={cn("max-w-sm", className)}
    >
      <h2 className="font-semibold">Extend Order</h2>

      <div className="w-full h-px border border-[#DADADA52] dark:border-border-dark-200"></div>
      <div className="flex flex-col gap-4 *:flex *:justify-between">
        <div>
          <TextSm className="text-grey3">Plan</TextSm>
          <TextSm>{data.days}</TextSm>
        </div>
        <div>
          <TextSm className="text-grey3">Quantity</TextSm>
          <TextSm>{data.qty}</TextSm>
        </div>
        <div>
          <TextSm className="text-grey3">Approx. Expire Date</TextSm>
          <TextSm>{adjustedExpireAt.toLocaleDateString()}</TextSm>
        </div>
      </div>
      <div className="w-full h-px border border-dashed border-[#DADADA52] dark:border-border-dark-200 my-2"></div>
      <div className="flex justify-between">
        <TextSm>Total</TextSm>
        <TextSm className="text-primary-dark">${data.amount.toFixed(2)}</TextSm>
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
