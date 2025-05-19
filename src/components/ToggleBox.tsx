import cn from "@/utils/cn";
import React from "react";

interface ToggleBoxProps {
  checked: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

const ToggleBox: React.FC<ToggleBoxProps> = ({
  checked,
  onChange,
  disabled,
}) => {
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
          disabled && "opacity-70 cursor-default",
          "relative w-10 h-5 bg-grey2 dark:bg-dark/50 rounded-md transition-all",
          "border-[0.5px] border-borderGrey2 dark:border-border-dark-300",
          "after:bg-white after:dark:bg-dark-200/50 after:border after:border-borderGrey after:dark:border-dark-300",
          "after:absolute after:top-[1px] after:left-[0.25px] after:h-4 after:w-4 after:rounded-md after:transition-all",
          checked
            ? "dark:bg-dark after:bg-lightBlue after:border-blueBorder after:dark:bg-lightBlue after:translate-x-5 after:shadow-toggleBox-shadow"
            : ""
        )}
      ></div>
    </label>
  );
};

export default ToggleBox;
