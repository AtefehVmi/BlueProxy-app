"use client";

import React, { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hooks/useFetch";
import { confirmEmail } from "@/services/Api";
import useDisclosure from "@/hooks/useDisclosure";
import Modal from "@/components/Modal";
import Image from "next/image";
import Button from "@/components/Button";

import ConfirmationImage from "public/images/conf-icons.png";
import Loader from "@/components/Loader";
import { Dialog } from "@headlessui/react";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";

const EmailConfirm = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const code = searchParams.get("code");

  const { fetch, loading } = useFetch(confirmEmail, false, {
    toastOnError: true,
  });

  useEffect(() => {
    if (code) {
      fetch(code)
        .then(() => {
          onOpen();
          queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.PACKAGES,
          });
          queryClient.invalidateQueries({
            queryKey: QUERY_KEYS.TRIAL_DETAILS,
          });
          router.replace("");
        })
        .catch(() => {
          router.replace("");
          onClose();
        });
    }
  }, [searchParams]);

  if (loading) {
    return (
      <Dialog
        open={true}
        onClose={() => {}}
        className="z-10 fixed inset-0 flex w-screen items-center justify-center bg-black/40 transition duration-300 ease-out data-[closed]:opacity-0"
      >
        <Loader className="text-foreground" />
      </Dialog>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      handleClose={onClose}
      hasCloseButton={false}
      className="!p-4 max-w-sm"
    >
      <div>
        <div className="bg-primary-dark/10 dark:bg-dark-200 flex justify-center items-center py-10 rounded-xl conf-bg">
          <Image src={ConfirmationImage} alt="" unoptimized />
        </div>
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <p className="font-bold">Email Confirmed!</p>
        <p className="text-sm">
          You have received 1GB of rotating residential traffic, it will expire
          in 24 hours.
        </p>
      </div>
      <div className="flex gap-2 w-full *:flex-1">
        <Button variant="primary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default EmailConfirm;
