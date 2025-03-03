"use client";

import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { InvoicesData } from "@/constants/types";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import InvoicesTableHeading from "./InvoicesTableHeading";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getInvoicesData } from "@/services/Api";
import { useSearchParams } from "next/navigation";
import Pagination from "@/components/Pagination/Pagination";

const columnHelper = createColumnHelper<InvoicesData>();

const InvoicesTable = ({ className }: { className?: string }) => {
  const { data: invoices } = useQuery({
    queryKey: QUERY_KEYS.INVOICES,
    queryFn: () => getInvoicesData(),
  });
  const params = useSearchParams();

  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;
  console.log(invoices);

  const data: InvoicesData[] = [
    {
      id: 109248,
      amount: "20.41",
      type: "Balance Top Up",
      status: "Completed",
      date: "12/21/23",
    },
    {
      id: 882214,
      amount: "100.21",
      type: "Proxy Refill",
      status: "Failed",
      date: "12/21/23",
    },
    {
      id: 921451,
      amount: "502.12",
      type: "Proxy Refill",
      status: "Expired",
      date: "12/21/23",
    },
    {
      id: 745632,
      amount: "250.00",
      type: "Balance Top Up",
      status: "Completed",
      date: "01/05/24",
    },
    {
      id: 335478,
      amount: "75.89",
      type: "Proxy Refill",
      status: "Failed",
      date: "01/12/24",
    },
    {
      id: 663214,
      amount: "310.45",
      type: "Proxy Refill",
      status: "Expired",
      date: "01/18/24",
    },
    {
      id: 482915,
      amount: "50.25",
      type: "Balance Top Up",
      status: "Completed",
      date: "01/25/24",
    },
    {
      id: 917362,
      amount: "499.99",
      type: "Proxy Refill",
      status: "Failed",
      date: "02/01/24",
    },
    {
      id: 541287,
      amount: "130.00",
      type: "Balance Top Up",
      status: "Expired",
      date: "02/05/24",
    },
    {
      id: 312846,
      amount: "80.50",
      type: "Proxy Refill",
      status: "Completed",
      date: "02/10/24",
    },
    {
      id: 654231,
      amount: "420.75",
      type: "Proxy Refill",
      status: "Failed",
      date: "02/12/24",
    },
    {
      id: 785493,
      amount: "99.99",
      type: "Balance Top Up",
      status: "Expired",
      date: "02/15/24",
    },
    {
      id: 894215,
      amount: "1,200.00",
      type: "Proxy Refill",
      status: "Completed",
      date: "02/20/24",
    },
    {
      id: 983654,
      amount: "250.00",
      type: "Proxy Refill",
      status: "Failed",
      date: "02/25/24",
    },
    {
      id: 112365,
      amount: "35.99",
      type: "Balance Top Up",
      status: "Expired",
      date: "03/01/24",
    },
    {
      id: 773215,
      amount: "600.00",
      type: "Proxy Refill",
      status: "Completed",
      date: "03/05/24",
    },
    {
      id: 221478,
      amount: "150.75",
      type: "Balance Top Up",
      status: "Failed",
      date: "03/10/24",
    },
    {
      id: 993415,
      amount: "85.50",
      type: "Proxy Refill",
      status: "Expired",
      date: "03/15/24",
    },
    {
      id: 564892,
      amount: "320.00",
      type: "Balance Top Up",
      status: "Completed",
      date: "03/20/24",
    },
  ];

  const columns = [
    columnHelper.accessor("id", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          ID
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{info.getValue()}</TextSm>
      ),
    }),
    columnHelper.accessor("amount", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Amount
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">${info.getValue()}</TextSm>
      ),
    }),
    columnHelper.accessor("type", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Type
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{info.getValue()}</TextSm>
      ),
    }),
    columnHelper.accessor("status", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Status
        </TextXs>
      ),
      cell: (info) => {
        const value = info.getValue();
        return (
          <div
            className={cn(
              "flex items-center w-fit gap-1 border rounded-2xl px-3 py-1 shadow-status-shadow",
              value === "Completed"
                ? "border-lightGreen bg-borderGreen text-Green2"
                : value === "Expired" || "Failed"
                ? "text-red border-red bg-red/20"
                : "text-grey3"
            )}
          >
            <span
              className={cn(
                "rounded-full h-2 w-2",
                value === "Completed"
                  ? "bg-Green2"
                  : value === "Expired" || "Failed"
                  ? "bg-red"
                  : "bg-grey3"
              )}
            ></span>
            <TextSm className="font-medium">{value || "null"}</TextSm>
          </div>
        );
      },
    }),
    columnHelper.accessor("date", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Date
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{info.getValue()}</TextSm>
      ),
    }),
  ];

  return (
    <Card className={cn("rounded-10 pt-2 pb-6 px-0", className)}>
      <InvoicesTableHeading className="px-1.5 pb-2 border-b border-borderGrey" />
      <Table columns={columns} data={data} />
      <Pagination limit={limit} offset={offset} totalCount={data.length} />
    </Card>
  );
};

export default InvoicesTable;
