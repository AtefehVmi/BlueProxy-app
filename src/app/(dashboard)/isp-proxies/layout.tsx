import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";
import React from "react";

const IspLayout: React.FC<{ children?: React.ReactNode }> = async ({
  children,
}) => {
  return (
    <div>
      <RotatingHeading
        className="hidden lg:block"
        type="isp"
        title="ISP Proxies"
        purchaseUrl="/isp-proxies/purchase"
        proxiesUrl="/isp-proxies/proxies"
      />
      <div className="py-2.5"></div>
      {children}
    </div>
  );
};

export default IspLayout;
