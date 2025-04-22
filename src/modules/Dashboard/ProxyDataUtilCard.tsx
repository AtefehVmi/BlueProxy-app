import TextXs from "@/components/Typography/TextXs";
import DataUtilIcon from "public/icons/dataUtil-icon.svg";
import TotalSpendIcon from "public/icons/spend-icon.svg";
import PieChart from "./PieChart";
import TextSm from "@/components/Typography/TextSm";
import Card from "@/components/Card";

const ProxyDataUtilCard = () => {
  return (
    <Card className="w-full h-[21.06rem]">
      <div className="flex justify-between items-center">
        <div className="flex gap-2.5 items-center">
          <DataUtilIcon />
          <TextXs className="text-textLightGrey">Proxy Data Utilization</TextXs>
        </div>
      </div>

      <div className="h-px w-full bg-lightGrey mt-5"></div>

      <div className="mt-4">
        <PieChart data={[]} />
      </div>
    </Card>
  );
};
export default ProxyDataUtilCard;
