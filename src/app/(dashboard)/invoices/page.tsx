"use client";

import DashboardHeading from "@/modules/Dashboard/MainHeading";
import InvoicesTable from "@/modules/Invoices/InvoicesTable";

const Invoices = () => {
  return (
    <div>
      <DashboardHeading title="Invoices" showLastLogin />
      <InvoicesTable className="mt-16" />
    </div>
  );
};
export default Invoices;
