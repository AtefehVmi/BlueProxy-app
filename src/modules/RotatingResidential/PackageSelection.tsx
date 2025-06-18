"use client";

import { useQuery } from "@tanstack/react-query";
import CustomPlan from "./CustomPlan";
import Packages from "./Packages";
import { QUERY_KEYS } from "@/constants/keys";
import { getProductss } from "@/services/Api";
import React from "react";
import { PackageData } from "@/constants/types";

interface PackageSelectionProps {
  selectedPackage: PackageData | null;
  onSelectPackage: (packageData: PackageData | null) => void;
  className?: string;
}

const PackageSelection: React.FC<PackageSelectionProps> = ({
  selectedPackage,
  onSelectPackage,
  className,
}) => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.RESI_PRODUCTS,
    queryFn: () => getProductss(),
    select: (response) => {
      const products = response.data;
      return products.find((item: any) => item.name === "Residential Proxy");
    },
  });

  console.log("plans", data?.plans);

  const pricePerGB = data?.plans?.[0]?.ppu ? parseFloat(data.plans[0].ppu) : 3;

  const handleSelectPackage = (packageData: PackageData | null) => {
    onSelectPackage(packageData);
  };

  return (
    <div className={className}>
      <Packages
        onSelectPackage={handleSelectPackage}
        selectedPackage={selectedPackage}
      />
      <CustomPlan
        onSelectCustomPlan={handleSelectPackage}
        pricePerGB={pricePerGB}
        className="mt-6"
      />
    </div>
  );
};
export default PackageSelection;
