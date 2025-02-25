import Button from "@/components/Button";
import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import cn from "@/utils/cn";
import { createColumnHelper } from "@tanstack/react-table";

type TableData = {
  traffic: number;
  volumeDiscount: number;
  pricePerGB: number;
  totalPrice: number;
  action: string;
};

const columnHelper = createColumnHelper<TableData>();

const Packages = ({
  className,
  onSelectPackage,
  selectedPackage,
}: {
  className?: string;
  onSelectPackage: (data: TableData | null) => void;
  selectedPackage: TableData | null;
}) => {
  const data: TableData[] = [
    {
      traffic: 1,
      volumeDiscount: 10,
      pricePerGB: 3.0,
      totalPrice: 2.5,
      action: "Select",
    },
    {
      traffic: 5,
      volumeDiscount: 3,
      pricePerGB: 2.85,
      totalPrice: 12.5,
      action: "Select",
    },
    {
      traffic: 10,
      volumeDiscount: 0,
      pricePerGB: 2.7,
      totalPrice: 25.0,
      action: "Select",
    },
    {
      traffic: 25,
      volumeDiscount: 0,
      pricePerGB: 2.55,
      totalPrice: 60.0,
      action: "Select",
    },
    {
      traffic: 50,
      volumeDiscount: 6,
      pricePerGB: 2.4,
      totalPrice: 120.0,
      action: "Select",
    },
    {
      traffic: 100,
      volumeDiscount: 4,
      pricePerGB: 2.0,
      totalPrice: 230.0,
      action: "Select",
    },
  ];

  const columns = [
    columnHelper.accessor("traffic", {
      header: () => (
        <TextXs className="text-grey3 font-semibold">Traffic</TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{`${info.getValue()} GB`}</TextSm>
      ),
    }),
    columnHelper.accessor("volumeDiscount", {
      header: () => (
        <TextXs className="text-grey3 font-semibold">Volume Discount</TextXs>
      ),
      cell: (info) => (
        <div className="h-4 w-40 flex items-center gap-2">
          <div className="relative w-32 h-1 bg-grey2 rounded-lg overflow-hidden">
            <div
              className="h-full bg-lightBlue rounded-lg transition-all duration-300"
              style={{ width: `${info.getValue()}%` }}
            />
          </div>
          <TextXs className="text-lightBlue font-medium">
            {info.getValue()}%
          </TextXs>
        </div>
      ),
    }),
    columnHelper.accessor("pricePerGB", {
      header: () => (
        <TextXs className="text-grey3 font-semibold">Price Per GB</TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{`$${info
          .getValue()
          .toFixed(2)}`}</TextSm>
      ),
    }),
    columnHelper.accessor("totalPrice", {
      header: () => (
        <TextXs className="text-grey3 font-semibold">Total Price</TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{`$${info
          .getValue()
          .toFixed(2)}`}</TextSm>
      ),
    }),
    columnHelper.accessor("action", {
      header: "",
      cell: (info) => {
        const rowData = info.row.original;
        const isSelected = selectedPackage?.traffic === rowData.traffic;

        return (
          <Button
            variant={isSelected ? "primaryBig" : "secondary"}
            onClick={() => onSelectPackage(isSelected ? null : rowData)}
          >
            {isSelected ? "Selected" : "Select"}
          </Button>
        );
      },
    }),
  ];

  return (
    <Card className={cn("rounded-10 pt-4 pb-6 px-0", className)}>
      <h4 className="text-lg px-4 leading-5 font-medium">
        Choose your package
      </h4>
      <Table columns={columns} data={data} />
    </Card>
  );
};

export default Packages;
