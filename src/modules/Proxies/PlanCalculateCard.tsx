"use client";

import Card from "@/components/Card";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import PlanCard from "./PlanCard";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import Button from "@/components/Button";

type LocationOption = {
  label: string;
  value: number;
};

type Props = {
  className?: string;
  setPrice: (price: number) => void;
  selectedPlanID: number | null;
  setSelectedPlanID: (id: number | null) => void;
  setLocationID: (location: number | null) => void;
  locationID: number | null;
  quantity: number;
  setQuantity: (q: number) => void;
  locationOptions: LocationOption[];
  pricing: any;
};

const PlanCalculateCard: React.FC<Props> = ({
  className,
  selectedPlanID,
  setSelectedPlanID,
  setLocationID,
  locationID,
  quantity,
  setQuantity,
  locationOptions,
  pricing,
}) => {
  return (
    <Card className={cn(className)}>
      <div className="flex items-center justify-between">
        <TextSm>Custom plan calculator</TextSm>
        <TextXs className="text-grey3">
          Get instant pricing for any trafffic volume{" "}
        </TextXs>
      </div>

      <div>
        <div className="mt-5 grid grid-cols-2 1900:grid-cols-4 gap-2">
          {pricing?.map(
            (plan: { plan: string; price: number; plan_id: number }) => (
              <PlanCard
                key={plan.plan_id}
                setSelectedDay={() => setSelectedPlanID(plan.plan_id)}
                isChecked={selectedPlanID === plan.plan_id}
                day={plan.plan}
                price={plan.price}
              />
            )
          )}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-4">
          <Autocomplete
            onChange={({ value }) => {
              setLocationID(value);
            }}
            options={locationOptions}
            label="Select Region"
            nextToStartAdronment={true}
            startAdornment="Country"
            value={locationID}
            className="mt-4"
            searchable={true}
          />

          <InputText
            onChange={(e) => setQuantity(Number(e.target.value))}
            startAdornmentSecondary
            label="Select Quantity"
            className="mt-4 w-full"
            startAdornment="Quantity"
            nextToStartAdronment={true}
            value={quantity}
            type="number"
          />
        </div>

        <div className="flex justify-end">
          <Button className="mt-5 px-8 py-2">Calculate</Button>
        </div>
      </div>
    </Card>
  );
};
export default PlanCalculateCard;
