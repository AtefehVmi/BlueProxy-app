import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import React, { FC, SVGProps } from "react";

interface FeaturesCardProps {
  title: string;
  desc: string;
  Icon: FC<SVGProps<SVGElement>>;
}

const FeaturesCard: React.FC<FeaturesCardProps> = ({ title, desc, Icon }) => {
  return (
    <Card className="flex dark:bg-dark-200 items-center gap-4 1700:gap-5 w-full md:w-fit">
      {Icon && <Icon />}
      <div>
        <TextSm className="font-medium">{title}</TextSm>
        <TextXs className="text-grey3 font-medium mt-1">{desc}</TextXs>
      </div>
    </Card>
  );
};
export default FeaturesCard;
