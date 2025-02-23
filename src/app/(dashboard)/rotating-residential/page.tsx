import Features from "@/modules/RotatingResidential/Features";
import Packages from "@/modules/RotatingResidential/Packages";
import RotatingHeading from "@/modules/RotatingResidential/RotatingHeading";

const RotatingResidential = () => {
  return (
    <div className="mt-14 mx-12">
      <RotatingHeading />
      <div className="py-2.5"></div>
      <Features />
      <div className="grid grid-cols-[calc(100%_-_488px)_488px]">
        <Packages className="mt-10" />
      </div>
    </div>
  );
};
export default RotatingResidential;
