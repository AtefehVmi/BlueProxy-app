/* eslint-disable @typescript-eslint/no-explicit-any */
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import React, { FC, SVGProps } from "react";

interface Tab {
  id: string;
  header: string | React.ReactNode;
  icon?: FC<SVGProps<SVGElement>>;
}

interface TabGroupProps {
  className?: string;
  tabs: Tab[];
  activeTab: Tab;
  onTabChange: (tab: any) => void;
}

const TabGroup = ({
  tabs,
  className,
  onTabChange,
  activeTab,
}: TabGroupProps) => {
  return (
    <div
      className={cn(
        "flex p-1 rounded-lg gap-3 overflow-auto w-fit bg-grey2 whitespace-nowrap",
        className
      )}
    >
      {tabs.map((tab, index) => (
        <TextXs
          key={index}
          className={cn(
            "px-3 py-2 rounded-md cursor-pointer font-medium shadow-filter",
            "flex items-center gap-3",
            activeTab.id === tab.id
              ? "bg-white text-black"
              : "bg-transparent text-grey3"
          )}
          onClick={() => onTabChange(tab)}
        >
          {tab.icon && (
            <tab.icon
              className={cn(activeTab.id === tab.id ? "text-lightBlue" : "")}
            />
          )}
          {tab.header}
        </TextXs>
      ))}
    </div>
  );
};

export default TabGroup;
