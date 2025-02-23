import cn from "@/utils/cn";
import Table from "./Table";

const Packages = ({ className }: { className: string }) => {
  return (
    <div
      className={cn(
        "border border-borderGrey shadow-card-shadow bg-white",
        "rounded-10 px-4 pt-4 pb-6",
        className
      )}
    >
      <h4 className="text-lg leading-5 font-medium">Choose your package</h4>
      <Table className="mt-5" />
    </div>
  );
};
export default Packages;
