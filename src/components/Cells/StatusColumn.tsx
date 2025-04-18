import cn from "@/utils/cn";
import React from "react";
import TextSm from "../Typography/TextSm";

const StatusColumn = ({ value }: { value: string }) => {
  const isSuccess = value === "Completed" || value === "Confirmed";
  const isError = value === "Expired" || value === "Failed";

  const containerClass = cn(
    "flex items-center w-fit gap-1 border rounded-2xl px-3 py-1 shadow-status-shadow",
    isSuccess
      ? "border-lightGreen bg-borderGreen text-Green2"
      : isError
      ? "text-red border-red bg-red/20"
      : "text-grey3"
  );

  const dotClass = cn(
    "rounded-full h-2 w-2",
    isSuccess ? "bg-Green2" : isError ? "bg-red" : "bg-grey3"
  );

  return (
    <div className={containerClass}>
      <span className={dotClass}></span>
      <TextSm className="font-medium">{value || "null"}</TextSm>
    </div>
  );
};

export default StatusColumn;
