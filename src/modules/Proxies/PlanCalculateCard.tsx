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

type DurationOption = {
  label: string;
  value: number;
};
type Props = {
  className?: string;
  setPrice: (price: number) => void;
  setSelectedDuration: (duration: number | null) => void;
  selectedDuration: number | null;
  selectedDay: number | null;
  setSelectedDay: (day: number | null) => void;
  setLocationID: (location: number | null) => void;
  locationID: number | null;
  quantity: number;
  setQuantity: (q: number) => void;
  locationOptions: LocationOption[];
  durationOptions: DurationOption[];
};

const PlanCalculateCard: React.FC<Props> = ({
  className,
  selectedDuration,
  setSelectedDuration,
  selectedDay,
  setSelectedDay,
  setLocationID,
  locationID,
  quantity,
  setQuantity,
  locationOptions,
  durationOptions,
}) => {
  return (
    <Card className={cn(className)}>
      <div className="flex items-center justify-between">
        <TextSm>Custom plan calculator</TextSm>
        <TextXs className="text-grey3">
          Get instant pricing for any trafffic volume{" "}
        </TextXs>
      </div>

      <form>
        <div className="mt-5 grid grid-cols-2 1900:grid-cols-4 gap-2">
          <PlanCard
            day={1}
            price={320}
            isChecked={selectedDay === 1}
            setSelectedDay={setSelectedDay}
          />
          <PlanCard
            day={30}
            price={320}
            isChecked={selectedDay === 30}
            setSelectedDay={setSelectedDay}
          />
          <PlanCard
            day={60}
            price={320}
            isChecked={selectedDay === 60}
            setSelectedDay={setSelectedDay}
          />
          <PlanCard
            day={90}
            price={320}
            isChecked={selectedDay === 90}
            setSelectedDay={setSelectedDay}
          />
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
          />

          <Autocomplete
            nextToStartAdronment={true}
            onChange={({ value }) => setSelectedDuration(value)}
            options={durationOptions}
            label="Choose Duration"
            startAdornment="Duration"
            value={selectedDuration}
            className="mt-3"
          />

          <InputText
            onChange={(e) => setQuantity(Number(e.target.value))}
            startAdornmentSecondary
            label="Select Quantity"
            className="mt-4 w-full"
            startAdornment="Quantity"
            nextToStartAdronment={true}
            value={quantity}
          />
        </div>

        <div className="flex justify-end">
          <Button className="mt-5 px-8 py-2">{"Calculate"}</Button>
        </div>
      </form>
    </Card>
  );
};
export default PlanCalculateCard;
