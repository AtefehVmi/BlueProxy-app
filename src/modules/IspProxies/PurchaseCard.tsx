import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React from "react";

interface PurchaseCardProps {
  className?: string;
}

const PurchaseCard: React.FC<PurchaseCardProps> = ({ className }) => {
  return (
    <Card className={cn("p-3 w-fit", className)}>
      <TextXs className="font-medium">Purchase</TextXs>
      <p className="text-xxs font-medium text-textLightGrey">
        You are still able to use your previous active plans.
      </p>
    </Card>
  );
};
export default PurchaseCard;
