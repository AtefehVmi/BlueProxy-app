"use client";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import Link from "next/link";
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
        "flex p-1 rounded-lg gap-3 overflow-auto w-fit bg-grey2 whitespace-nowrap",
        className
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab.id === tab.id;

        return (
          <TextXs
            key={index}
            className={cn(
              "px-3 py-2 rounded-md cursor-pointer font-medium shadow-filter",
              "flex items-center gap-3",
              isActive ? "bg-white text-black" : "bg-transparent text-grey3"
            )}
            onClick={() => handleChange(tab)}
          >
            {tab.icon && (
              <tab.icon className={cn(isActive ? "text-lightBlue" : "")} />
            )}
            {tab.url ? (
              <p className="text-inherit">{tab.header}</p>
            ) : (
              tab.header
            )}
          </TextXs>
        );
      })}
    </div>
  );
};

export default TabGroup;
