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

interface StatisticsCardProps {
  className?: string;
  title: string;
  balance?: React.ReactNode | number;
  Icon?: FC<SVGProps<SVGElement>>;
  desc?: string;
  tag?: string;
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
    <Card className={cn(className, "w-full md:w-fit p-3")}>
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
          includeButton && "gap-8"
        )}
      >
        {desc && (
          <p className="text-22 font-medium whitespace-nowrap">{desc}</p>
        )}
        {balance || balance === 0 ? (
          <p className="text-22 font-medium flex gap-0.5 items-center min-w-[3ch]">
            ${balance}
          </p>
        ) : null}
        {tag && (
          <div
            className={cn(
              "border rounded-2xl px-2 py-0.5 border-borderGreen bg-lightGreen",
              "flex items-center"
            )}
          >
            <ArrowUpIcon />
            <TextXs className="text-Green">{tag}</TextXs>
          </div>
        )}
        {includeButton && (
          <Button className="whitespace-nowrap" Icon={AddIcon} onClick={onOpen}>
            Top up
          </Button>
        )}
      </div>
      <TopUpModal isOpen={isOpen} handleClose={onClose} />
    </Card>
  );
};
export default StatisticsCard;
