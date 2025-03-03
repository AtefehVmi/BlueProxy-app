"use client";

import InputText from "@/components/InputText";
import TabGroup from "@/components/TabGroup";
import cn from "@/utils/cn";
import SearchIcon from "public/icons/search-md.svg";

const tabs = [
  { id: "residentail", header: "Residential" },
  { id: "isp", header: "ISP" },
  { id: "balance_top_up", header: "Balance Top Up" },
];

interface InvoicesTableHeadingProps {
  className?: string;
  setSearchTerm: (value: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const InvoicesTableHeading: React.FC<InvoicesTableHeadingProps> = ({
  className,
  setSearchTerm,
  activeCategory,
  setActiveCategory,
}) => {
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
