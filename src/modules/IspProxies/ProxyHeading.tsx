import Heading from "@/components/Heading";
import TextXs from "@/components/Typography/TextXs";

const ProxyHeading = ({ title }: { title: string }) => {
  return (
    <div className="flex items-start justify-between">
      <div className="flex gap-2 items-center">
        <h1>{title}</h1>
        <div className="flex items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1">
          <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
          <TextXs>
            30.21 <span className="text-grey">/ 204 GB Remaining</span>
          </TextXs>
        </div>
      </div>

      <Heading />
    </div>
  );
};
export default ProxyHeading;
