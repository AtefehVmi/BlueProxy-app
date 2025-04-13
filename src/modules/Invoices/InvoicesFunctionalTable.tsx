"use client";

import DashboardHeading from "../Dashboard/MainHeading";
import InvoicesTable from "./InvoicesTable";

const InvoicesFunctionalTable = () => {
  return (
    <div>
      <DashboardHeading
        className="hidden lg:block"
        title="Invoices"
        showLastLogin
      />
      <InvoicesTable className="mt-16" />
    </div>
  );
};
export default InvoicesFunctionalTable;
