"use client";

import InputText from "@/components/InputText";
import TabGroup from "@/components/TabGroup";
import cn from "@/utils/cn";
import SearchIcon from "public/icons/search-md.svg";

const tabs = [
  { id: 1, header: "Residential" },
  { id: 2, header: "ISP" },
  { id: 3, header: "Balance Top Up" },
];

interface InvoicesTableHeadingProps {
  className?: string;
  setSearchTerm: (value: string) => void;
  activeCategory: number;
  setActiveCategory: (category: number) => void;
}

const InvoicesTableHeading: React.FC<InvoicesTableHeadingProps> = ({
  className,
  setSearchTerm,
  activeCategory,
  setActiveCategory,
}) => {
  // Ensure that activeTab is always a valid tab or fallback to the first tab
  const activeTab = tabs.find((tab) => tab.id === activeCategory) || tabs[0];

  return (
    <div className={cn("flex items-center justify-between", className)}>
      <TabGroup
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveCategory(tab.id)}
      />
      <InputText
        searchBar={true}
        placeholder="Search"
        startAdornment={<SearchIcon />}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default InvoicesTableHeading;
