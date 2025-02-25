"use client";

import { useQuery } from "@tanstack/react-query";
import CustomPlan from "./CustomPlan";
import Packages from "./Packages";
import { QUERY_KEYS } from "@/constants/keys";
import { getPremiumResiPricing } from "@/services/Api";
import { useState } from "react";

const PackageSelection = () => {
  const { data } = useQuery({
    queryKey: QUERY_KEYS.PREMIUM_RESI,
    queryFn: () => getPremiumResiPricing(),
  });

  const [selectedPackage, setSelectedPackage] = useState(null);

  const pricePerGB = data?.length ? parseFloat(data[0].price) : 2.5;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSelectPackage = (packageData: any | null) => {
    setSelectedPackage(packageData);
  };
  console.log(selectedPackage);
  return (
    <div>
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
