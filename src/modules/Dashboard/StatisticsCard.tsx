"use client";
import TextXs from "@/components/Typography/TextXs";
import ArrowUpIcon from "public/icons/arrow-narrow-up-right.svg";
import AddIcon from "public/icons/add-icon.svg";
import cn from "@/utils/cn";
import React, { FC, SVGProps } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import useDisclosure from "@/hooks/useDisclosure";
import TopUpModal from "../TopUpModal";
import ArrowDownIcon from "public/icons/arrow-narrow-down-right.svg";
import DashIcon from "public/icons/minus.svg";

interface StatisticsCardProps {
  className?: string;
  title: string;
  balance?: React.ReactNode | number;
  Icon?: FC<SVGProps<SVGElement>>;
  desc?: React.ReactNode | number;
  tag?: React.ReactNode | number;
  includeButton?: boolean;
}

const StatisticsCard: React.FC<StatisticsCardProps> = ({
  className,
  title,
  desc,
  tag,
  Icon,
  includeButton,
  balance,
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Card
      className={cn(className, "flex-1 1700:flex-auto w-full md:w-fit p-3")}
    >
      <div className="flex grow items-center gap-2">
        {Icon && <Icon className="text-textLightGrey" />}
        <TextXs className="text-textLightGrey whitespace-nowrap">
          {title}
        </TextXs>
      </div>
      <div
        className={cn(
          "mt-1.5 flex items-center justify-between",
          tag && "gap-3",
          includeButton && "gap-4 1700:gap-8"
        )}
      >
        {desc && (
          <p className="text-lg 1700:text-22 font-medium whitespace-nowrap">
            {desc}
          </p>
        )}
        {balance || balance === 0 ? (
          <p className="text-lg 1700:text-22 font-medium flex gap-0.5 items-center min-w-[3ch]">
            ${balance}
          </p>
        ) : null}
        {includeButton && (
          <Button className="whitespace-nowrap" Icon={AddIcon} onClick={onOpen}>
            Top up
          </Button>
        )}
        {tag !== undefined && tag !== null && (
          <div
            className={cn(
              "rounded-2xl border",
              "text-xs font-medium flex items-center gap-1 px-2 py-1 dark:text-white",
              typeof tag === "number"
                ? tag > 0
                  ? "border-borderGreen bg-lightGreen dark:bg-Green3 text-Green"
                  : tag < 0
                  ? "border-red2 bg-red2/25 text-red2 dark:bg-rose-600"
                  : "border-borderGrey6 bg-borderGrey6/15 text-borderGrey6 dark:border-border-dark-300"
                : ""
            )}
          >
            {typeof tag === "number" ? (
              <>
                {tag > 0 ? (
                  <ArrowUpIcon />
                ) : tag < 0 ? (
                  <ArrowDownIcon />
                ) : (
                  <DashIcon />
                )}
                {tag}%
              </>
            ) : (
              tag
            )}
          </div>
        )}
      </div>
      <TopUpModal isOpen={isOpen} handleClose={onClose} />
    </Card>
  );
};
export default StatisticsCard;
