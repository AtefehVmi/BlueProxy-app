import Button from "@/components/Button";
import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import CubeIcon from "public/icons/cube.svg";
import LinesImage from "public/icons/lines-inputs.svg";
import CheckIcon from "public/icons/check.svg";
import React from "react";

type Props = {
  isChecked: boolean;
  day: string;
  price: number;
  setSelectedDay: (day: string) => void;
};

const PlanCard: React.FC<Props> = ({
  isChecked,
  day,
  price,
  setSelectedDay,
}) => {
  const onEnter = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const key = e.key;
    if (key === "Enter" || key === " " || key === "Spacebar") {
      e.preventDefault();
      (e.target as HTMLElement).click();
    }
  };

  return (
    <div
      className="cursor-pointer"
      onClick={() => setSelectedDay(day)}
      onKeyDown={onEnter}
      role="button"
      tabIndex={1}
    >
      <Card className="p-2.5 flex items-center justify-between">
        <div className="flex items-center">
          <CubeIcon />
          <TextXs className="text-foreground ml-2">{day}</TextXs>
          <LinesImage className="ml-3" />
          <TextXs className="ml-3">${price}</TextXs>
        </div>

        <Button
          className="px-2.5 py-2"
          variant={isChecked ? "primaryBig" : "secondary"}
        >
          <CheckIcon />
        </Button>
      </Card>
    </div>
  );
};

export default PlanCard;
