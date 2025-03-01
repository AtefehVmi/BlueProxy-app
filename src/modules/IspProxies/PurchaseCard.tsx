import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React from "react";

interface PurchaseCardProps {
  className?: string;
}

const PurchaseCard: React.FC<PurchaseCardProps> = ({ className }) => {
  return (
    <Card className={cn("p-3 w-fit", className)}>
      <TextXs>Purchase</TextXs>
      <TextSm className="text-textLightGrey">
        You are still able to use your previous active plans.
      </TextSm>
    </Card>
  );
};
export default PurchaseCard;
