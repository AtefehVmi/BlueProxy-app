"use client";
import Modal from "@/components/Modal";
import React, { useEffect, useState } from "react";
import Button from "@/components/Button";
import { toast } from "react-toastify";
import PasswordInput from "@/components/PasswordInput";
import StrengthMeter from "@/components/StrengthMeter";
import useFetch from "@/hooks/useFetch";
import { changeResidentialCredentials } from "@/services/Api";
import cn from "@/utils/cn";

interface ModalProps {
  isOpen: boolean;
  handleClose: () => void;
  className?: string;
  data?: {
    password?: string;
  };
}

const CredentialChangeModal = ({
  isOpen,
  handleClose,
  className,
  data,
}: ModalProps) => {
  const [password, setPassword] = useState<string>(data?.password ?? "");
  const [criteria, setCriteria] = useState({
    length: false,
    number: false,
    uppercase: false,
    lowercase: false,
    noSpecialChars: false,
  });

  const { loading, fetch } = useFetch(changeResidentialCredentials, false, {
    toastOnError: true,
  });

  useEffect(() => {
    if (data?.password) {
      setPassword(data?.password);
      checkCriteria(data?.password);
    }
  }, [data]);

  const criteriaText: { [key in keyof typeof criteria]: string } = {
    length: "At least 15 characters",
    number: "At least one number",
    uppercase: "At least one uppercase letter",
    lowercase: "At least one lowercase letter",
    noSpecialChars: "No special characters",
  };

  const checkCriteria = (value: string) => {
    setCriteria({
      length: value.length >= 15,
      number: /[0-9]/.test(value),
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      noSpecialChars: /^[a-zA-Z0-9]*$/.test(value),
    });
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    checkCriteria(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !criteria.length ||
      !criteria.number ||
      !criteria.uppercase ||
      !criteria.lowercase ||
      !criteria.noSpecialChars
    ) {
      toast.error("Password does not meet all criteria!");
      return;
    }
    if (password.length > 20) {
      toast.error("Password can't be longer than 20 character");
      return;
    }
    fetch(password).then(() => {
      toast.success("Password Changed, it will take a while to take affect.");
      handleClose();
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      handleClose={handleClose}
      className={cn("!p-4 max-w-lg", className)}
      hasCloseButton={false}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold">Change Residential Password</h3>
        </div>
        <p className="text-sm text-foreground/50">
          Changing password will take a while to take affect.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          autoComplete="off"
        >
          <PasswordInput
            name="residential-proxy-key"
            id="residential-proxy-key"
            label="Password"
            autoComplete="new-password"
            value={password}
            className="w-full"
            onChange={(e) => handlePasswordChange(e.target.value)}
          />

          <StrengthMeter
            totalBars={Object.keys(criteria).length}
            strength={Object.values(criteria).filter(Boolean).length}
          />

          <div className="flex flex-col gap-2">
            {(Object.keys(criteria) as (keyof typeof criteria)[]).map((key) => (
              <div key={key} className="flex items-center gap-2">
                <div
                  className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                    criteria[key]
                      ? "border-borderGrey4 dark:border-white/30"
                      : "border-foreground/50"
                  }`}
                >
                  {criteria[key] && (
                    <div className="h-2 w-2 rounded-full bg-primary-dark"></div>
                  )}
                </div>
                <p
                  className={`text-sm ${
                    criteria[key] ? "text-foreground" : "text-foreground/50"
                  }`}
                >
                  {criteriaText[key]}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-2 w-full mt-4">
            <Button
              variant="secondary"
              onClick={handleClose}
              className="flex-1 basis-1/2"
              type="button"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              className="flex-1 basis-1/2"
              loading={loading}
            >
              Change
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default CredentialChangeModal;
