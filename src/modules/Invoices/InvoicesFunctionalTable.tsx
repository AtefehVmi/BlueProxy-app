"use client";

import DashboardHeading from "../Dashboard/MainHeading";
import InvoicesTable from "./InvoicesTable";

const InvoicesFunctionalTable = ({ tab }: { tab?: string }) => {
  return (
    <div className="h-full flex flex-col">
      <DashboardHeading
        className="hidden lg:flex"
        title="Invoices"
        showLastLogin
      />
      <InvoicesTable className="flex-1 mt-16" tab={tab} />
    </div>
  );
};
export default InvoicesFunctionalTable;
