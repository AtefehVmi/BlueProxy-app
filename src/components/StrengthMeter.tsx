import React from "react";

import cn from "@/utils/cn";

export interface PasswordStrengthMeterProps {
  strength?: number;
  totalBars?: number;
}

const StrengthMeter: React.FC<PasswordStrengthMeterProps> = ({
  strength = 0,
  totalBars = 5,
}) => {
  const effectiveStrength = Math.min(strength, totalBars);

  const getClassNames = (idx: number) =>
    cn(
      "h-1.5 flex-1 rounded-2xl",
      idx + 1 > effectiveStrength && "bg-[#3D475C]",
      idx + 1 <= effectiveStrength && "bg-[#4CBB17]"
    );

  const statusClassName = cn(
    "text-darkText",
    effectiveStrength > 0 && "text-[#4CBB17]"
  );

  return (
    <div className="flex flex-col gap-y-5">
      <div className="relative flex justify-between gap-2">
        <div className="absolute -bottom-[25px] right-0 text-sm text-darkText">
          <p className={statusClassName}>
            {strength}/{totalBars}
          </p>
        </div>
        {[...Array(totalBars)].map((_, idx) => (
          <div key={idx} className={getClassNames(idx)}></div>
        ))}
      </div>
    </div>
  );
};

export default StrengthMeter;
