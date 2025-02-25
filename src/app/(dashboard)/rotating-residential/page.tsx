import CustomPlan from "@/modules/RotatingResidential/CustomPlan";
import Features from "@/modules/RotatingResidential/Features";
import OrderSummary from "@/modules/RotatingResidential/OrderSummary";
import Packages from "@/modules/RotatingResidential/Packages";
import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";

const RotatingResidential = () => {
  return (
    <div className="mt-14 mx-12">
      <RotatingHeading />
      <div className="py-2.5"></div>
      <Features />
      <div className="grid grid-cols-[calc(100%_-_488px)_488px] mt-10 gap-6">
        <div>
          <Packages />
          <CustomPlan className="mt-6" />
        </div>
        <OrderSummary className="h-fit" />
      </div>
    </div>
  );
};
export default RotatingResidential;
