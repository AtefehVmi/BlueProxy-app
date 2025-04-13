import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";
import React from "react";

const DatacenterLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div>
      <RotatingHeading
        className="hidden lg:block"
        type="datacenter"
        title="Datacenter Proxies"
        purchaseUrl="/datacenter-proxies/purchase"
        proxiesUrl="/datacenter-proxies/proxies"
      />
      <div className="py-2.5"></div>
      {children}
    </div>
  );
};

export default DatacenterLayout;
