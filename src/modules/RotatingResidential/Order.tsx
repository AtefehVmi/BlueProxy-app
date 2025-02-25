import OrderSummary from "./OrderSummary";
import PackageSelection from "./PackageSelection";

const Order = () => {
  return (
    <div className="grid grid-cols-[calc(100%_-_488px)_488px] mt-10 gap-6">
      <PackageSelection />
      <OrderSummary className="h-fit" />
    </div>
  );
};
export default Order;
