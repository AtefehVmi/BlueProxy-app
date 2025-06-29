import cn from "@/utils/cn";
import React from "react";
import TextXs from "../Typography/TextXs";

const StatusColumn = ({ value }: { value: string }) => {
  const lowerCased = value?.toLowerCase();
  const isSuccess =
    lowerCased === "completed" ||
    lowerCased === "active" ||
    lowerCased === "confirmed";
  const isError = lowerCased === "expired" || lowerCased === "failed";

  const containerClass = cn(
    "flex items-center w-fit gap-1.5 border rounded-2xl px-3 py-1 shadow-status-shadow capitalize",
    isSuccess
      ? "border-Green2 bg-Green2 text-white"
      : isError
      ? "bg-red border-red text-white"
      : "text-grey3"
  );

  const dotClass = cn(
    "rounded-full h-1.5 w-1.5",
    isSuccess || isError ? "bg-white" : "bg-grey3"
  );

  return (
    <div className={containerClass}>
      <span className={dotClass}></span>
      <TextXs responsive className="font-medium capitalize">
        {lowerCased || "null"}
      </TextXs>
    </div>
  );
};

export default StatusColumn;
