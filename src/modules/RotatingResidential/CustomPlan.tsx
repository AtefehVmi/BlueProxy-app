import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React from "react";

interface CustomPlanProps {
  className?: string;
}

const CustomPlan: React.FC<CustomPlanProps> = ({ className }) => {
  return (
    <Card className={cn(className)}>
      <div className="flex justify-between items-center">
        <TextSm className="font-medium">Custom plan calculator</TextSm>
        <TextXs className="font-medium text-grey3">
          Get instant pricing for any traffic volume
        </TextXs>
      </div>
      <div className="flex gap-3 mt-5 w-full">
        <InputText
          placeholder="Enter GB Amount"
          endAdornment="GB"
          className="w-full"
        />
        <Button className="px-8">Calculate</Button>
      </div>
    </Card>
  );
};
export default CustomPlan;
