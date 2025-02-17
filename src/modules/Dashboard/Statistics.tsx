import StatisticsCard from "./StatisticsCard";
import ConsumedGBIcon from "public/icons/consumedGB-icon.svg";
import LeftGBIcon from "public/icons/leftGB-icon.svg";
import ResponseTimeIcon from "public/icons/resTime-icon.svg";
import BalanceIcon from "public/icons/balance-icon.svg";

const Statistics = () => {
  return (
    <div className="flex items-center gap-5">
      <StatisticsCard
        includeButton
        Icon={BalanceIcon}
        title="Balance"
        desc="$32,450"
      />
      <StatisticsCard
        title="Total GB consumed"
        Icon={ConsumedGBIcon}
        desc="30.21 GB"
        tag="15.8%"
      />
      <StatisticsCard title="Total GB left" Icon={LeftGBIcon} desc="204 GB" />
      <StatisticsCard
        title="Average Response Time"
        Icon={ResponseTimeIcon}
        desc="0.14ms"
      />
    </div>
  );
};
export default Statistics;
