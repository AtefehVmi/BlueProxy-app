import cn from "@/utils/cn";
import React from "react";

interface ToggleBoxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
}

const ToggleBox: React.FC<ToggleBoxProps> = ({ checked, onChange }) => {
  return (
    <label className="inline-flex items-center cursor-pointer relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={!onChange}
      />
      <div
        className={cn(
          "relative w-10 h-5 bg-grey2 rounded transition-all border border-borderGrey2",
          "after:absolute after:top-[1.55px] after:left-px after:bg-white after:h-4 after:w-4 after:rounded after:border after:border-borderGrey after:transition-all",
          checked
            ? "after:bg-lightBlue after:border-blueBorder after:translate-x-5 after:shadow-toggleBox-shadow"
            : ""
        )}
      ></div>
    </label>
  );
};

export default ToggleBox;
