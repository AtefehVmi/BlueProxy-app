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
import { useRouter, useSearchParams } from "next/navigation";
import Pagination from "@/components/Pagination/Pagination";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getInvoicesData } from "@/services/Api";
import { useState } from "react";
import StatusColumn from "@/components/Cells/StatusColumn";

const columnHelper = createColumnHelper<InvoicesData>();

const InvoicesTable = ({
  tab,
  className,
}: {
  tab?: string;
  className?: string;
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeType, setActiveType] = useState(tab ?? 0);

  const params = useSearchParams();
  const limit = params.get("limit") ? parseInt(params.get("limit")!) : 10;
  const offset = params.get("offset") ? parseInt(params.get("offset")!) : 0;

  const router = useRouter();

  const changeTab = (name: string) => {
    const urlParams = new URLSearchParams();
    urlParams.set("tab", name);
    router.replace(`?${urlParams.toString()}`);
    const selectedType = name === "residential" ? 0 : 1;
    setActiveType(selectedType);
  };

  const { data: invoices, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.INVOICES, limit, offset],
    queryFn: () => getInvoicesData(false, limit, offset),
    select: (data: any) => {
      return data || [];
    },
  });

  console.log(invoices?.items);

  const paginatedData = (invoices?.items ?? []).slice(offset, offset + limit);
  const filteredData = paginatedData.filter(
    (invoice: { id: { toString: () => string | string[] } }) =>
      invoice.id.toString().includes(searchTerm)
  );

  const getColumns = (type: string) => {
    const baseColumns = [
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
      columnHelper.accessor("total_amount", {
        header: () => (
          <TextXs className="text-grey3 font-semibold whitespace-nowrap">
            Amount
          </TextXs>
        ),
        cell: (info) => (
          <TextSm className="font-medium">${info.getValue()}</TextSm>
        ),
      }),
      columnHelper.accessor("status", {
        header: () => (
          <TextXs className="text-grey3 font-semibold whitespace-nowrap">
            Status
          </TextXs>
        ),
        cell: (info) => {
          const value =
            info.getValue().toLowerCase() === "confirmed"
              ? "Completed"
              : info.getValue();
          return <StatusColumn value={value} />;
        },
      }),
      columnHelper.accessor("created", {
        header: () => (
          <TextXs className="text-grey3 font-semibold whitespace-nowrap">
            Date
          </TextXs>
        ),
        cell: (info) => {
          const formatDate = (timestamp: string) => {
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
            <TextSm className="font-medium">
              {formatDate(info.getValue())}
            </TextSm>
          );
        },
      }),
    ];

    if (type === "residential") {
      return [
        ...baseColumns.slice(0, 2),
        columnHelper.accessor("quantity", {
          header: () => (
            <TextXs className="text-grey3 font-semibold whitespace-nowrap">
              Quantity
            </TextXs>
          ),
          cell: (info) => (
            <TextSm className="font-medium">{info.getValue()}</TextSm>
          ),
        }),
        // columnHelper.accessor("coupon", {
        //   header: () => (
        //     <TextXs className="text-grey3 font-semibold whitespace-nowrap">
        //       Coupon
        //     </TextXs>
        //   ),
        //   cell: (info) => (
        //     <TextSm className="font-medium">{info.getValue() ?? "N/A"}</TextSm>
        //   ),
        // }),
        ...baseColumns.slice(2),
      ];
    } else if (type === "isp") {
      return [
        ...baseColumns.slice(0, 2),
        columnHelper.accessor("quantity", {
          header: () => (
            <TextXs className="text-grey3 font-semibold whitespace-nowrap">
              Quantity
            </TextXs>
          ),
          cell: (info) => (
            <TextSm className="font-medium">{info.getValue()}</TextSm>
          ),
        }),
        // columnHelper.accessor("days", {
        //   header: () => (
        //     <TextXs className="text-grey3 font-semibold whitespace-nowrap">
        //       Plan
        //     </TextXs>
        //   ),
        //   cell: (info) => (
        //     <TextSm className="font-medium">{info.getValue()}</TextSm>
        //   ),
        // }),
        // columnHelper.accessor("coupon", {
        //   header: () => (
        //     <TextXs className="text-grey3 font-semibold whitespace-nowrap">
        //       Coupon
        //     </TextXs>
        //   ),
        //   cell: (info) => (
        //     <TextSm className="font-medium">{info.getValue() ?? "N/A"}</TextSm>
        //   ),
        // }),
        ...baseColumns.slice(2),
      ];
    }

    return baseColumns;
  };

  const columns = getColumns(activeType.toString());

  return (
    <Card className={cn("rounded-10 pt-0 pb-6 px-0 flex flex-col", className)}>
      <InvoicesTableHeading
        activeCategory={activeType.toString()}
        setActiveCategory={changeTab}
        setSearchTerm={setSearchTerm}
        className={cn(
          "px-1.5 pb-2 border-b border-borderGrey dark:border-border-dark-300",
          "dark:bg-dark-200 pt-2 rounded-lg"
        )}
      />
      <Table
        isLoading={isLoading}
        columns={columns}
        data={filteredData}
        className="flex-1"
      />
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
