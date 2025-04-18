"use client";

import InputText from "@/components/InputText";
import TabGroup from "@/components/TabGroup";
import cn from "@/utils/cn";
import SearchIcon from "public/icons/search-md.svg";

const tabs = [
  { id: "residential", header: "Residential" },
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
    <div className={cn("grid grid-cols-1 md:grid-cols-12 gap-y-2", className)}>
      <TabGroup
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={(tab) => setActiveCategory(tab.id)}
        className="grow col-span-1 md:col-span-7 xl:col-span-9"
      />
      <InputText
        searchBar={true}
        placeholder="Search"
        startAdornment={<SearchIcon />}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="md:col-span-5 xl:col-span-3"
      />
    </div>
  );
};

export default InvoicesTableHeading;
