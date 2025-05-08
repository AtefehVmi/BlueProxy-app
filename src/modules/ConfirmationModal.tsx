"use client";
import Modal from "@/components/Modal";
import useDisclosure from "@/hooks/useDisclosure";
import React, { useEffect, useState } from "react";

import ConfirmationImage from "public/images/conf-icons.png";
import Image from "next/image";
import Button from "@/components/Button";
import useFetch from "@/hooks/useFetch";
import { getTrialDetails, resendVerification } from "@/services/Api";
import { toast } from "react-toastify";
import { useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

const COOKIE_KEY = "hide_confirmation_modal";

const ConfirmationModal = ({
  controllable = false,
  shouldOpen = false,
  afterClose,
}: {
  controllable?: boolean;
  shouldOpen?: boolean;
  afterClose?: () => void;
}) => {
  const { isOpen, onClose, onOpen } = useDisclosure(false);
  const [dontShow, setDontShow] = useState(false);
  const searchParams = useSearchParams();

  const { data: trialDetails } = useQuery({
    queryKey: QUERY_KEYS.TRIAL_DETAILS,
    queryFn: getTrialDetails,
  });

  const { fetch, loading } = useFetch(resendVerification, false, {
    toastOnError: true,
  });

  const handleResendEmail = () => {
    fetch().then(() => {
      toast.success("Email was resent. Please check your inbox.");
    });
  };

  useEffect(() => {
    if (shouldOpen) {
      onOpen();
    }
  }, [shouldOpen]);

  const handleClose = () => {
    if (dontShow) {
      Cookies.set(COOKIE_KEY, "1", { expires: 7 });
    }
    onClose();
    if (afterClose) {
      afterClose();
    }
  };

  useEffect(() => {
    if (controllable) return;
    if (Cookies.get(COOKIE_KEY)) return;
    if (trialDetails && trialDetails.used_trial) {
      const hasCode = searchParams.get("code");
      if (!trialDetails.is_redeemed && !hasCode) {
        onOpen();
      }
    }
  }, [trialDetails]);

  return (
    <Modal
      isOpen={isOpen}
      handleClose={handleClose}
      hasCloseButton={false}
      className="!p-4 max-w-sm"
    >
      <div>
        <div className="bg-primary-dark/10 dark:bg-dark-200 flex justify-center items-center py-10 rounded-xl conf-bg">
          <Image src={ConfirmationImage} alt="" unoptimized />
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <p className="font-bold">Cofirm Your Email to Claim 1GB Trial!</p>
        <p className="text-sm">
          You have registered with a trial code <br />
          To claim the 1GB trial, you must verify your email.
        </p>
        <div className="flex gap-1 cursor-pointer">
          <input
            type="checkbox"
            id="hide"
            name="hide"
            className="cursor-pointer"
            onChange={(e) => setDontShow(e.target.checked)}
          />
          <label
            htmlFor="hide"
            className="text-xs text-foreground/50 cursor-pointer"
          >
            Don’t show this again.
          </label>
        </div>
      </div>
      <div className="flex gap-2 w-full">
        <Button
          variant="secondary"
          onClick={handleClose}
          className="flex-1 basis-1/2"
        >
          Close
        </Button>
        <Button
          variant="primary"
          onClick={handleResendEmail}
          loading={loading}
          className="flex-1 basis-1/2"
        >
          Resend
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
