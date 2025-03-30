"use client";

import React from "react";
import DiscordIcon from "public/icons/discord-icon.svg";
import TelegramIcon from "public/icons/telegram-icon.svg";
import BalanceIcon from "public/icons/balance-icon.svg";
import Lines from "public/icons/lines.svg";
import AddIcon from "public/icons/add-icon.svg";
import Link from "next/link";
import Button from "./Button";
import TextXs from "./Typography/TextXs";
import TextSm from "./Typography/TextSm";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getUser } from "@/services/Api";
import Loader from "./Loader";
import Image from "next/image";
import HeadingDropdown from "./HeadingDropdown";
import useDisclosure from "@/hooks/useDisclosure";
import TopUpModal from "@/modules/TopUpModal";

const Heading = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.USER,
    queryFn: () => getUser(),
  });

  return (
    <div className="flex flex-wrap items-center gap-5">
      <div className="flex gap-2">
        <Link
          className="rounded-lg bg-grey2 hover:bg-gray-200 p-3"
          href={"https://t.me/beyondproxys"}
        >
          <TelegramIcon />
        </Link>

        <Link
          className="rounded-lg bg-grey2 hover:bg-gray-200 p-3"
          href={"https://discord.gg/beyondproxy"}
        >
          <DiscordIcon />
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
            <TextXs className="text-white">{`${data?.user.first_name
              .charAt(0)
              .toUpperCase()}${data?.user.last_name
              .charAt(0)
              .toUpperCase()}`}</TextXs>
          </div>
        )}

        <div className="flex gap-2.5 items-center">
          <TextSm>{isLoading ? <Loader /> : data?.user.email}</TextSm>
          <HeadingDropdown />
        </div>
      </div>

      <div className="bg-grey2 rounded-lg p-2.5 gap-1.5 flex items-center">
        <div className="flex gap-1.5 items-center">
          <BalanceIcon />
          <TextXs className="text-textLightGrey">Balance</TextXs>
        </div>
        <Lines />
        <TextXs>${isLoading ? <Loader /> : data?.user.balance}</TextXs>
      </div>

      <Button
        variant="primaryBig"
        className="whitespace-nowrap"
        Icon={AddIcon}
        onClick={onOpen}
      >
        Top up
      </Button>
      <TopUpModal isOpen={isOpen} handleClose={onClose} />
    </div>
  );
};
export default Heading;
