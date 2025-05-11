"use client";

import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import PlanCard from "./PlanCard";
import Autocomplete from "@/components/Autocomplete";
import InputText from "@/components/InputText";
import Loader from "@/components/Loader";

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
  setData: (key: string, value?: string | number | null) => void;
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
  setData,
  quantity,
  setQuantity,
  locationOptions,
  pricing,
}) => {
  return (
    <Card className={cn(className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-lg px-4 leading-5 font-medium">Plans</h4>
        <TextXs className="text-grey3">Select your desired plan.</TextXs>
      </div>

      <div>
        <div className="mt-5 grid grid-cols-1 xl:grid-cols-2 1900:grid-cols-4 gap-2">
          {!pricing && <Loader />}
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

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Autocomplete
            onChange={({ option, value }) => {
              setLocationID(value);
              setData("location_name", option?.label);
            }}
            options={locationOptions}
            label="Select Region"
            nextToStartAdronment={true}
            startAdornment="Country"
            value={locationID}
            searchable={true}
          />

          <InputText
            onChange={(e) => setQuantity(Number(e.target.value))}
            label="Select Quantity"
            className="w-full"
            startAdornment="Quantity"
            nextToStartAdronment={true}
            value={quantity}
            paddingY="py-[5.2px]"
            type="number"
          />
        </div>
      </div>
    </Card>
  );
};
export default PlanCalculateCard;
