import TextXs from "@/components/Typography/TextXs";
import ArrowUpIcon from "public/icons/arrow-narrow-up-right.svg";
import AddIcon from "public/icons/add-icon.svg";
import cn from "@/utils/cn";
import React from "react";
import Button from "@/components/Button";

interface StatisticsCardProps {
  className?: string;
  title: string;
  Icon?: React.ElementType;
  desc: string;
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
}) => {
  return (
    <div
      className={cn(
        className,
        "rounded-lg border w-full whitespace-nowrap border-borderGrey p-3 bg-white shadow-card-shadow"
      )}
    >
      <div className="flex grow items-center gap-2.5">
        {Icon && <Icon />}
        <TextXs className="text-textLightGrey">{title}</TextXs>
      </div>
      <div
        className={cn(
          "mt-1.5 flex items-center justify-between",
          tag && "gap-3",
          includeButton && "gap-8"
        )}
      >
        <p className="text-22 font-medium">{desc}</p>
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
        {includeButton && <Button Icon={AddIcon}>Top up</Button>}
      </div>
    </div>
  );
};
export default StatisticsCard;
