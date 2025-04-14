import Button from "@/components/Button";
import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import CubeIcon from "public/icons/cube.svg";
import LinesImage from "public/icons/lines-inputs.svg";
import CheckIcon from "public/icons/check.svg";
import React from "react";

type Props = {
  isChecked: boolean;
  day: number;
  price: number;
  setSelectedDay: (day: number) => void;
};

const PlanCard: React.FC<Props> = ({
  isChecked,
  day,
  price,
  setSelectedDay,
}) => {
  return (
    <Card className="p-2.5 flex items-center justify-between">
      <div className="flex items-center">
        <CubeIcon />
        <TextXs className="text-textLightGrey ml-2">
          {day} {day > 1 ? "Days" : "Day"}
        </TextXs>
        <LinesImage className="ml-3" />
        <TextXs className="ml-3">${price}</TextXs>
      </div>

      <Button
        className="px-2.5 py-2"
        variant={isChecked ? "primaryBig" : "secondary"}
        onClick={() => setSelectedDay(day)}
      >
        <CheckIcon />
      </Button>
    </Card>
  );
};

export default PlanCard;
