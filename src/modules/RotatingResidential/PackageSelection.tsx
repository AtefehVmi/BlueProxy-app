"use client";

import { useQuery } from "@tanstack/react-query";
import CustomPlan from "./CustomPlan";
import Packages from "./Packages";
import { QUERY_KEYS } from "@/constants/keys";
import { getPremiumResiPricing, getProductss } from "@/services/Api";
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
    queryKey: QUERY_KEYS.PREMIUM_RESI,
    queryFn: () => getPremiumResiPricing(),
  });

  const { data: p } = useQuery({
    queryKey: QUERY_KEYS.PRODUCTS,
    queryFn: () => getProductss(),
  });
  console.log(p);

  const pricePerGB = data?.length ? parseFloat(data[0].price) : 3;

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
