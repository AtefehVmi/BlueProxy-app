import cn from "@/utils/cn";
import React from "react";
import DiscordIcon from "public/icons/discord-icon.svg";
import TelegramIcon from "public/icons/telegram-icon.svg";
import ChevronSelectorIcon from "public/icons/chevron-selector-vertical.svg";
import BalanceIcon from "public/icons/balance-icon.svg";
import Lines from "public/icons/lines.svg";
import AddIcon from "public/icons/add-icon.svg";
import Link from "next/link";
import Button from "./Button";

interface HeadingProps {
  className?: string;
}

const Heading: React.FC<HeadingProps> = ({ className }) => {
  return (
    <div className={cn(className, "flex items-start justify-between")}>
      <div></div>
      <div className="flex items-center gap-5">
        <div className="flex gap-2">
          <Link
            className="w-10 h-10 rounded-lg bg-grey2 flex items-center justify-center"
            href={""}
          >
            <TelegramIcon />
          </Link>

          <Link
            className="w-10 h-10 rounded-lg bg-grey2 flex items-center justify-center"
            href={""}
          >
            <DiscordIcon />
          </Link>
        </div>

        <div className="flex gap-2.5">
          <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
            <p className="text-white text-xs font-medium">MQ</p>
          </div>
          <div className="flex gap-2.5 items-center">
            <p className="text-sm leading-4 font-medium">magiq@gmail.com</p>
            <ChevronSelectorIcon />
          </div>
        </div>

        <div className="bg-grey2 rounded-lg p-2.5 gap-1.5 flex items-center">
          <div className="flex gap-1.5 items-center">
            <BalanceIcon />
            <p className="text-textLightGrey font-medium text-xs">Balance</p>
          </div>
          <Lines />
          <p className="font-medium text-xs">$320</p>
        </div>

        <Button Icon={AddIcon}>Top up</Button>
      </div>
    </div>
  );
};
export default Heading;
