/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { InvoicesData } from "@/constants/types";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import InvoicesTableHeading from "./InvoicesTableHeading";
import { useSearchParams } from "next/navigation";
import Pagination from "@/components/Pagination/Pagination";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getInvoicesData } from "@/services/Api";
import { useEffect, useState } from "react";

const columnHelper = createColumnHelper<InvoicesData>();

const InvoicesTable = ({ className }: { className?: string }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [invoicesDetail, setInvoicesDetail] = useState("residential");

  const params = useSearchParams();
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const { data: invoices, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.INVOICES, limit, offset, invoicesDetail],
    queryFn: () => getInvoicesData(false, limit, offset),
    select: (data: any) => {
      return data?.[invoicesDetail] || [];
    },
  });

  const paginatedData = (invoices ?? []).slice(offset, offset + limit);
  const filteredData = paginatedData.filter(
    (invoice: { id: { toString: () => string | string[] } }) =>
      invoice.id.toString().includes(searchTerm)
  );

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
    columnHelper.accessor("days", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Plan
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
              value === "Completed" || "Confirmed"
                ? "border-lightGreen bg-borderGreen text-Green2"
                : value === "Expired" || "Failed"
                ? "text-red border-red bg-red/20"
                : "text-grey3"
            )}
          >
            <span
              className={cn(
                "rounded-full h-2 w-2",
                value === "Completed" || "Confirmed"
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
    columnHelper.accessor("created_at", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Date
        </TextXs>
      ),
      cell: (info) => {
        const formatDate = (timestamp: string): string => {
          const date = new Date(timestamp);
          return date
            .toLocaleString("en-GB", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            })
            .replace(",", "");
        };

        return (
          <TextSm className="font-medium">{formatDate(info.getValue())}</TextSm>
        );
      },
    }),
  ];

  return (
    <Card className={cn("rounded-10 pt-2 pb-6 px-0", className)}>
      <InvoicesTableHeading
        activeCategory={invoicesDetail}
        setActiveCategory={setInvoicesDetail}
        setSearchTerm={setSearchTerm}
        className="px-1.5 pb-2 border-b border-borderGrey"
      />
      <Table isLoading={isLoading} columns={columns} data={filteredData} />
      <div className="my-5"></div>
      <Pagination
        limit={limit}
        offset={offset}
        totalCount={filteredData.length}
      />
    </Card>
  );
};

export default InvoicesTable;
