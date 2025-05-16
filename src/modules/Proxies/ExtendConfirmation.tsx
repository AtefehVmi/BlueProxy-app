import Button from "@/components/Button";
import Modal from "@/components/Modal";
import TextSm from "@/components/Typography/TextSm";
import { QUERY_KEYS } from "@/constants/keys";
import useFetch from "@/hooks/useFetch";
import { extendOrder } from "@/services/Api";
import { InvoicesProps } from "@/services/models";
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

  return (
    <Modal isOpen={isOpen} handleClose={handleClose} className={className}>
      <h2 className="font-semibold">Extending Order #{data?.id}</h2>
      <TextSm>
        You are about extend your proxies for another {data?.days}, this action
        will cost you ${data?.amount}.
      </TextSm>
      <div className="flex gap-5 w-full">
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
