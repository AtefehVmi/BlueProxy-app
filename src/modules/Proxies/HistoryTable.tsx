import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getInvoicesData } from "@/services/Api";
import { useRouter, useSearchParams } from "next/navigation";
import { Invoices, InvoicesProps } from "@/services/models";

const columnHelper = createColumnHelper<InvoicesProps>();

const HistoryTable = ({
  className,
  type,
}: {
  className?: string;
  type: "isp" | "datacenter";
}) => {
  const [selectedRow, setSelectedRow] = useState<InvoicesProps>();

  const params = useSearchParams();
  const router = useRouter();

  const limit = 50;
  const offset = 0;

  const { data: invoices, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.INVOICES, limit, offset, type],
    queryFn: () => getInvoicesData(true, limit, offset),
    select: (data: Invoices) => {
      return data?.[type] || [];
    },
  });

  useEffect(() => {
    if (!selectedRow) {
      return;
    }

    const newParams = new URLSearchParams(params.toString());
    newParams.set("id", selectedRow.payment_id);
    newParams.set("order_id", selectedRow.proxy_id.toString());
    router.replace(`?${newParams.toString()}`);
  }, [selectedRow]);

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
    columnHelper.accessor("expire_at", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Expire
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
    columnHelper.accessor("payment_id", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Order
        </TextXs>
      ),
      cell: (info) => {
        const value = info.getValue();
        const isSelected = selectedRow?.payment_id === value;

        return (
          <Button
            variant={isSelected ? "primary" : "secondary"}
            className="px-4 py-1"
            disabled={new Date(info.row.original.expire_at) < new Date()}
            onClick={() => setSelectedRow(info.row.original)}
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
      <Table columns={columns} data={invoices ?? []} isLoading={isLoading} />
    </Card>
  );
};

export default HistoryTable;
