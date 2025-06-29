"use client";

import DashboardHeading from "../Dashboard/MainHeading";
import InvoicesTable from "./InvoicesTable";

const InvoicesFunctionalTable = () => {
  return (
    <div className="h-full flex flex-col">
      <DashboardHeading
        className="hidden lg:flex"
        title="Invoices"
        showLastLogin
      />
      <InvoicesTable className="flex-1 mt-16" />
    </div>
  );
};
export default InvoicesFunctionalTable;
