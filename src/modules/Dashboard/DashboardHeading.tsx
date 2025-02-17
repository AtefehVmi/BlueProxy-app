import Heading from "@/components/Heading";
import TextXs from "@/components/Typography/TextXs";

const DashboardHeading = () => {
  return (
    <div className="flex items-start justify-between">
      <div>
        <div className="flex gap-2 items-center">
          <h1>Welcome back, magiq</h1>
          <div className="flex items-center border rounded-2xl border-borderGrey4 gap-1 px-2 py-1">
            <div className="h-1.5 w-1.5 bg-lightBlue rounded-full"></div>
            <TextXs>
              30.21 <span className="text-grey">/ 204 GB Remaining</span>
            </TextXs>
          </div>
        </div>
        <TextXs className="text-textLightGrey mt-2">
          Last logged in on Fri Dec 27
        </TextXs>
      </div>
      <Heading />
    </div>
  );
};
export default DashboardHeading;
