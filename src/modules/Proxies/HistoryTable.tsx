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
import { InvoicesProps } from "@/services/models";
import AutoRenewToggle from "./AutoRenewToggle";
import ProxiesOptions from "./ProxiesOptions";

const columnHelper = createColumnHelper<InvoicesProps>();

const HistoryTable = ({
  className,
  type,
  id,
}: {
  className?: string;
  type: "isp" | "datacenter";
  id: 2 | 3;
}) => {
  const [selectedRow, setSelectedRow] = useState<InvoicesProps>();

  const params = useSearchParams();
  const router = useRouter();

  const limit = 50;
  const offset = 0;

  const { data: invoices, isLoading } = useQuery({
    queryKey: [...QUERY_KEYS.INVOICES, limit, offset, id],
    queryFn: () => getInvoicesData(true, limit, offset),
    select: (data) => {
      return {
        ...data,
        items: data.items.filter((item) => item.product === id),
      };
    },
  });

  useEffect(() => {
    if (!selectedRow) {
      return;
    }

    const newParams = new URLSearchParams(params.toString());
    newParams.set("id", selectedRow.id.toString());
    newParams.set("order_id", selectedRow.id.toString());
    router.replace(`?${newParams.toString()}`);
  }, [selectedRow]);

  const columns = [
    columnHelper.accessor("id", {
      size: 80,
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          ID
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{info.getValue()}</TextSm>
      ),
    }),
    columnHelper.display({
      id: "duration",
      size: 100,
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Duration
        </TextXs>
      ),
      cell: (info) => {
        const duration = info.row.original.plan?.duration ?? 0;
        return <TextSm className="font-medium">{duration} Days</TextSm>;
      },
    }),
    columnHelper.accessor("created", {
      meta: {
        className: "hidden 1700:table-cell",
      },
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Order Date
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
    columnHelper.display({
      id: "expire",
      size: 110,
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Expire
        </TextXs>
      ),
      cell: (info) => {
        const created = new Date(info.row.original.created);
        const duration = info.row.original.plan?.duration ?? 0;
        const expire = new Date(created);
        expire.setDate(expire.getDate() + duration);

        return (
          <TextSm className="font-medium">{expire.toLocaleDateString()}</TextSm>
        );
      },
    }),
    columnHelper.accessor("auto_renew", {
      size: 80,
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Auto Extend
        </TextXs>
      ),
      cell: (info) => {
        const created = new Date(info.row.original.created);
        const duration = info.row.original.plan?.duration ?? 0;
        const expire = new Date(created);
        expire.setDate(created.getDate() + duration);

        return (
          <div className="flex gap-1 items-center">
            <AutoRenewToggle
              id={info.row.original.id}
              value={info.getValue()}
              expireDate={expire.toISOString().split("T")[0]}
            />
            <ProxiesOptions data={info.row.original} type={type} />
          </div>
        );
      },
    }),
    columnHelper.accessor("id", {
      size: 75,
      header: () => <></>,
      cell: (info) => {
        const value = info.getValue();
        const isSelected = selectedRow?.id === value;

        return (
          <div className="w-28">
            <Button
              variant={isSelected ? "primary" : "secondary"}
              className="px-4 !py-1 !leading-5"
              disabled={(() => {
                const created = new Date(info.row.original.created);
                const duration = info.row.original.plan?.duration ?? 0;
                const expire = new Date(created);
                expire.setDate(created.getDate() + duration);
                return expire < new Date();
              })()}
              onClick={() => setSelectedRow(info.row.original)}
            >
              {isSelected ? "Selected" : "View"}
            </Button>
          </div>
        );
      },
    }),
  ];

  return (
    <Card className={cn("rounded-10 pt-4 pb-6 px-0", className)}>
      <h4 className="text-lg px-4 leading-5 font-medium">History</h4>
      <Table
        columns={columns}
        data={invoices?.items ?? []}
        isLoading={isLoading}
        className="overflow-y-visible"
      />
    </Card>
  );
};

export default HistoryTable;
