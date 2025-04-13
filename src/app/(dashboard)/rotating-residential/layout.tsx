import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";
import React from "react";

const RotatingLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div>
      <RotatingHeading
        className="hidden lg:block"
        type="premium_residential"
        title="Rotating Residential"
        purchaseUrl="/rotating-residential/purchase"
        proxiesUrl="/rotating-residential/proxies"
      />
      <div className="py-2.5"></div>
      {children}
    </div>
  );
};

export default RotatingLayout;
