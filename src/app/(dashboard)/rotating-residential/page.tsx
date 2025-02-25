import Features from "@/modules/RotatingResidential/Features";
import Order from "@/modules/RotatingResidential/Order";
import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";

const RotatingResidential = () => {
  return (
    <div>
      <RotatingHeading />
      <div className="py-2.5"></div>
      <Features />
      <Order />
    </div>
  );
};
export default RotatingResidential;
