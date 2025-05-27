import Button from "@/components/Button";
import Dropdown from "@/components/Dropdown";
import InputText from "@/components/InputText";
import Modal from "@/components/Modal";
import useFetch from "@/hooks/useFetch";
import { getTopUpLink } from "@/services/Api";
import React, { useState } from "react";
import { toast } from "react-toastify";

interface ModalProps {
  className?: string;
  isOpen: boolean;
  handleClose: () => void;
}

const paymentOptions = [
  { value: "cryptomus", label: "Crypto" },
  { value: "stripe", label: "Card" },
];

const TopUpModal = ({ isOpen, handleClose }: ModalProps) => {
  const [amount, setAmount] = useState(5);
  const [paymentMethod, setPaymentMethod] = useState("stripe");

  const { fetch, loading } = useFetch(getTopUpLink, false, {
    toastOnError: true,
  });

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(+e.target.value);
  };

  const handlePaymentMethodChange = ({ value }: { value?: string }) => {
    setPaymentMethod(value ?? "cryptomus");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 4) {
      return toast.error("Minimum deposit is $4");
    }
    fetch({ amount: amount, payment_method: paymentMethod })
      .then((resp) => {
        const url = resp.url || resp?.checkout?.url;
        window.location.href = url;
      })
      .catch(() => {});
  };

  return (
    <Modal isOpen={isOpen} handleClose={handleClose}>
      <div>
        <div className="flex justify-between">
          <h2 className="text-lg font-bold">Add Balance</h2>
        </div>
        <form
          className="mt-7 w-full flex flex-col gap-6"
          onSubmit={handleSubmit}
        >
          <InputText
            label="Amount"
            className="w-full"
            max={100000}
            value={amount}
            onChange={handleAmountChange}
            type="number"
          />
          <Dropdown
            options={paymentOptions}
            value={paymentMethod}
            onChange={handlePaymentMethodChange}
            label="Payment Method"
            className=""
          />
          <div className="mt-4 flex w-full justify-stretch space-x-3">
            <Button
              type="button"
              onClick={handleClose}
              className="grow"
              variant="secondary"
            >
              Cancel
            </Button>
            <Button type="submit" className="grow" loading={loading}>
              Add Balance
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default TopUpModal;
