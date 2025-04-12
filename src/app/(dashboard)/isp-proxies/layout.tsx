import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";
import React from "react";

const RotatingLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div>
      <RotatingHeading
        title="ISP Proxies"
        purchaseUrl="/isp-proxies/purchase"
        proxiesUrl="/isp-proxies/proxies"
      />
      <div className="py-2.5"></div>
      {children}
    </div>
  );
};

export default RotatingLayout;
