import Button from "@/components/Button";
import Card from "@/components/Card";
import ResidentialMobile from "@/components/ResidentialMobile";
import Table from "@/components/Table";
import TextSm from "@/components/Typography/TextSm";
import TextXs from "@/components/Typography/TextXs";
import { PackageData } from "@/constants/types";
import cn from "@/utils/cn";
import { residentialPackages } from "@/utils/volumeDiscount";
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
  const data = residentialPackages;

  const columns = [
    columnHelper.accessor("traffic", {
      header: () => (
        <TextXs className="text-grey3 font-semibold whitespace-nowrap">
          Traffic
        </TextXs>
      ),
      minSize: 200,
      cell: (info) => (
        <div className="flex items-center gap-1.5">
          <TextSm className="font-medium">{`${info.getValue()} GB`}</TextSm>
          {info.row.original.recommended ? (
            <span
              className={cn(
                "border border-primary-dark bg-primary-dark/20 rounded-full",
                "text-primary-dark text-xs px-2 py-1 leading-none"
              )}
            >
              Recommended
            </span>
          ) : (
            ""
          )}
        </div>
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
          <div className="w-full flex lg:justify-end pr-2">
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
        Choose Your Package
      </h4>
      <div className="hidden lg:block">
        <Table columns={columns} data={data} />
      </div>
      <div className="block lg:hidden">
        <ResidentialMobile columns={columns} data={data} />
      </div>
    </Card>
  );
};

export default Packages;
