"use client";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import { useRouter } from "next/navigation";
import React, { FC, SVGProps } from "react";

interface Tab {
  id: string;
  header: string | React.ReactNode;
  icon?: FC<SVGProps<SVGElement>>;
  url?: string;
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
  const router = useRouter();

  const handleChange = (tab: Tab) => {
    if (tab.url) {
      return router.push(tab.url);
    }
    onTabChange(tab);
  };

  return (
    <div
      className={cn(
        "flex w-full p-1 rounded-lg gap-3 overflow-auto lg:w-fit bg-grey2 dark:bg-dark-200 whitespace-nowrap",
        "dark:border dark:border-border-dark-200",
        className
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab.id === tab.id;

        return (
          <button
            key={index}
            className={cn(
              "px-3 py-2 rounded-md cursor-pointer font-medium shadow-filter dark:shadow-none",
              "text-sm font-medium",
              "flex justify-center lg:justify-start items-center gap-3",
              "flex-1 lg:flex-auto",
              isActive
                ? "bg-white dark:bg-dark-300 text-foreground"
                : "bg-transparent text-grey3"
            )}
            onClick={() => handleChange(tab)}
          >
            {tab.icon && (
              <tab.icon className={cn(isActive ? "text-lightBlue" : "")} />
            )}
            {tab.header}
          </button>
        );
      })}
    </div>
  );
};

export default TabGroup;
