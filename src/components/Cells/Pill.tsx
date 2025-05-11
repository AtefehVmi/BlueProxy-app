import cn from "@/utils/cn";
import React from "react";
import TextXs from "../Typography/TextXs";
import Loader from "../Loader";

const Pill = ({
  value,
  isLoading,
}: {
  value?: string;
  isLoading?: boolean;
}) => {
  const containerClass = cn(
    "flex items-center w-fit gap-1.5 border dark:border-border-dark-300 rounded-2xl px-3 py-1 shadow-status-shadow capitalize",
    "text-foreground"
  );

  const dotClass = cn("rounded-full h-1.5 w-1.5", "bg-[#DEDEDE]");

  return (
    <div className={containerClass}>
      <span className={dotClass}></span>
      {isLoading ? (
        <Loader />
      ) : (
        <TextXs className="font-medium capitalize">{value}</TextXs>
      )}
    </div>
  );
};

export default Pill;
