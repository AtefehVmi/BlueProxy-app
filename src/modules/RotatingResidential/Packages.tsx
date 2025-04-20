import Button from "@/components/Button";
import Card from "@/components/Card";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { PackageData } from "@/constants/types";
import cn from "@/utils/cn";
import { getDiscountNumber } from "@/utils/volumeDiscount";
import { createColumnHelper } from "@tanstack/react-table";

const columnHelper = createColumnHelper<PackageData>();

const Packages = ({
  className,
  onSelectPackage,
  selectedPackage,
}: {
  className?: string;
  onSelectPackage: (data: PackageData | null) => void;
  selectedPackage: PackageData | null;
}) => {
  const data: PackageData[] = [
    {
      traffic: 1,
      volumeDiscount: getDiscountNumber(1),
      pricePerGB: 3.0,
      totalPrice: 3.0,
      action: "Select",
    },
    {
      traffic: 5,
      volumeDiscount: getDiscountNumber(5),
      pricePerGB: 2.85,
      totalPrice: 14.25,
      action: "Select",
    },
    {
      traffic: 10,
      volumeDiscount: getDiscountNumber(10),
      pricePerGB: 2.7,
      totalPrice: 27.0,
      action: "Select",
    },
    {
      traffic: 25,
      volumeDiscount: getDiscountNumber(25),
      pricePerGB: 2.55,
      totalPrice: 63.75,
      action: "Select",
    },
    {
      traffic: 50,
      volumeDiscount: getDiscountNumber(50),
      pricePerGB: 2.4,
      totalPrice: 120.0,
      action: "Select",
    },
    {
      traffic: 100,
      volumeDiscount: getDiscountNumber(100),
      pricePerGB: 1.95,
      totalPrice: 195.0,
      action: "Select",
    },
  ];

  const columns = [
    columnHelper.accessor("traffic", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Traffic
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{`${info.getValue()} GB`}</TextSm>
      ),
    }),
    columnHelper.accessor("volumeDiscount", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Volume Discount
        </TextXs>
      ),
      cell: (info) => (
        <div className="h-4 w-40 flex items-center gap-2">
          <div className="relative w-32 h-1 bg-grey2 dark:bg-border-dark-300 rounded-lg overflow-hidden">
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
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Price Per GB
        </TextXs>
      ),
      cell: (info) => (
        <TextSm className="font-medium">{`$${info
          .getValue()
          .toFixed(2)}`}</TextSm>
      ),
    }),
    columnHelper.accessor("totalPrice", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Total Price
        </TextXs>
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
          <div className="w-full flex justify-end pr-2">
            <Button
              variant={isSelected ? "primaryBig" : "secondary"}
              onClick={() => onSelectPackage(rowData)}
              className="w-[104px]"
            >
              {isSelected ? "Selected" : "Select"}
            </Button>
          </div>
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
