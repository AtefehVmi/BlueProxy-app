import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { InvoicesData } from "@/constants/types";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<InvoicesData>();

const InvoicesTable = ({ className }: { className?: string }) => {
  const data: InvoicesData[] = [];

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
  ];

  return (
    <Card className={cn("rounded-10 pt-4 pb-6 px-0", className)}>
      <h4 className="text-lg px-4 leading-5 font-medium">History</h4>
      <Table columns={columns} data={data} />
    </Card>
  );
};

export default InvoicesTable;
