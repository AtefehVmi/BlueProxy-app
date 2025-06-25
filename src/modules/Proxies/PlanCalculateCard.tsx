"use client";

import Card from "@/components/Card";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import PlanCard from "./PlanCard";
import InputText from "@/components/InputText";
import Loader from "@/components/Loader";
import Dropdown from "@/components/Dropdown";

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
  setLocationName: (location: string | null) => void;
  locationID: number | null;
  quantity: number;
  setQuantity: (q: number) => void;
  locationOptions: LocationOption[];
  pricing: any;
  locationList: any[];
};

const PlanCalculateCard: React.FC<Props> = ({
  className,
  selectedPlanID,
  setSelectedPlanID,
  setLocationID,
  setLocationName,
  locationID,
  quantity,
  setQuantity,
  locationList,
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
          {pricing?.map((plan: { name: string; ppu: number; id: number }) => (
            <PlanCard
              key={plan.id}
              setSelectedDay={() => setSelectedPlanID(plan.id)}
              isChecked={selectedPlanID === plan.id}
              day={plan.name}
              price={plan.ppu}
            />
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Dropdown
            onChange={({ value }) => {
              setLocationID(value ?? null);

              const selectedLoc = locationList.find((loc) => loc.id === value);
              setLocationName(selectedLoc?.name ?? null);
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
