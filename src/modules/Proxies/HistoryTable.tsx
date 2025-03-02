import { useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Table from "@/components/Table";
import ToggleBox from "@/components/ToggleBox";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { HistoryData } from "@/constants/types";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<HistoryData>();

const HistoryTable = ({ className }: { className?: string }) => {
  const [selectedRow, setSelectedRow] = useState<string | null>(null);

  const data: HistoryData[] = [
    // {
    //   duration: "1 Day",
    //   location: "United Kingdom",
    //   remaining: "23 Hours",
    //   quantity: 1,
    //   status: "active",
    //   date: "12-02-2025",
    //   autoRenew: true,
    //   order: "view",
    // },
    // {
    //   duration: "1 Day",
    //   location: "United Kingdom",
    //   remaining: "",
    //   quantity: 1,
    //   status: "expired",
    //   date: "12-02-2025",
    //   autoRenew: false,
    //   order: "view",
    // },
  ];

  const columns = [
    columnHelper.accessor("duration", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Duration
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{info.getValue()}</TextSm>
      ),
    }),
    columnHelper.accessor("location", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Location
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium text-grey8">{info.getValue()}</TextSm>
      ),
    }),
    columnHelper.accessor("remaining", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Remaining
        </TextXs>
      ),
      cell: (info) => {
        const value = info.getValue();
        return (
          <TextSm className={`font-medium ${!value ? "text-grey3" : ""}`}>
            {value || "null"}
          </TextSm>
        );
      },
    }),
    columnHelper.accessor("quantity", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Quantity
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium text-grey8">{info.getValue()}</TextSm>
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
              value === "active"
                ? "border-lightGreen bg-borderGreen text-Green2"
                : value === "expired"
                ? "text-red border-red bg-red/20"
                : "text-grey3"
            )}
          >
            <span
              className={cn(
                "rounded-full h-2 w-2",
                value === "active"
                  ? "bg-Green2"
                  : value === "expired"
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
    columnHelper.accessor("autoRenew", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          AutoRenew
        </TextXs>
      ),
      cell: (info) => {
        const value = info.getValue();
        return <ToggleBox checked={value} />;
      },
    }),
    columnHelper.accessor("order", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Order
        </TextXs>
      ),
      cell: (info) => {
        const rowIndex = info.row.index;
        const isSelected = selectedRow === rowIndex.toString();

        return (
          <Button
            variant={isSelected ? "primary" : "secondary"}
            className="px-4 py-1"
            onClick={() =>
              setSelectedRow(isSelected ? null : rowIndex.toString())
            }
          >
            {isSelected ? "Open" : "View"}
          </Button>
        );
      },
    }),
  ];

  return (
    <Card className={cn("rounded-10 pt-4 pb-6 px-0", className)}>
      <h4 className="text-lg px-4 leading-5 font-medium">History</h4>
      <Table columns={columns} data={data} />
    </Card>
  );
};

export default HistoryTable;
