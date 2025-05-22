"use client";

import React from "react";
import TelegramIcon from "public/icons/telegram-icon.svg";
import BalanceIcon from "public/icons/balance-icon.svg";
import GiftIcon from "public/icons/gift.svg";
import Lines from "public/icons/lines.svg";
import AddIcon from "public/icons/add-icon.svg";
import Link from "next/link";
import Button from "./Button";
import TextXs from "./Typography/TextXs";
import TextSm from "./Typography/TextSm";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getTrialDetails, getUser } from "@/services/Api";
import Loader from "./Loader";
import Image from "next/image";
import HeadingDropdown from "./HeadingDropdown";
import useDisclosure from "@/hooks/useDisclosure";
import TopUpModal from "@/modules/TopUpModal";
import cn from "@/utils/cn";
import ConfirmationModal from "@/modules/ConfirmationModal";

const Heading = ({ className }: { className?: string }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: trialOpen,
    onOpen: trialOnOpen,
    onClose: trialClose,
  } = useDisclosure();

  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  const { data: trialDetails } = useQuery({
    queryKey: QUERY_KEYS.TRIAL_DETAILS,
    queryFn: getTrialDetails,
  });

  return (
    <div
      className={cn("flex flex-wrap items-center gap-4 1700:gap-5", className)}
    >
      {trialDetails?.used_trial && !trialDetails.is_redeemed && (
        <div>
          <Button
            Icon={GiftIcon}
            className="!gap-2 py-2.5 !px-2.5"
            onClick={trialOnOpen}
          >
            <span className="block 1700:hidden">Free Trial</span>
            <span className="hidden 1700:block">Unclaimed Free Trial</span>
          </Button>
          <ConfirmationModal
            controllable
            shouldOpen={trialOpen}
            afterClose={trialClose}
          />
        </div>
      )}
      <div className="flex gap-2">
        <Link
          className={cn(
            "rounded-lg bg-grey2 dark:bg-dark hover:bg-[#24A1DE] dark:hover:bg-[#24A1DE] p-3 ",
            "text-[#B1B1B1] hover:text-white dark:hover:text-white"
          )}
          href={"https://t.me/beyondproxys"}
          target="_blank"
        >
          <TelegramIcon className="" />
        </Link>
      </div>

      <div className="flex gap-2.5">
        {isLoading ? (
          <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
            <Loader className="w-4 h-4 text-white" />
          </div>
        ) : data?.user.profile_pic ? (
          <Image
            src={data.user.profile_pic}
            alt="Profile Picture"
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
            <TextXs className="text-white">{`${data?.user.email
              .charAt(0)
              .toUpperCase()}${data?.user.email
              .charAt(1)
              .toUpperCase()}`}</TextXs>
          </div>
        )}

        <div className="flex gap-2.5 items-center">
          <TextSm>{isLoading ? <Loader /> : data?.user.email}</TextSm>
          <HeadingDropdown />
        </div>
      </div>

      <button
        className="bg-grey2 dark:bg-dark hover:bg-grey2/70 dark:hover:bg-dark-300 rounded-lg p-2.5 gap-1.5 flex items-center cursor-pointer"
        onClick={onOpen}
      >
        <div className="flex gap-1.5 items-center">
          <BalanceIcon />
          <TextXs className="text-textLightGrey">Balance</TextXs>
        </div>
        <Lines />
        <TextXs>${isLoading ? <Loader /> : data?.user.balance}</TextXs>
      </button>

      <Button
        variant="primaryBig"
        className="whitespace-nowrap"
        onClick={onOpen}
      >
        <AddIcon />
        Top up
      </Button>
      <TopUpModal isOpen={isOpen} handleClose={onClose} />
    </div>
  );
};
export default Heading;
