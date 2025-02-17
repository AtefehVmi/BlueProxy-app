import DashboardHeading from "@/modules/Dashboard/DashboardHeading";
import Statistics from "@/modules/Dashboard/Statistics";

const Dashboard = () => {
  return (
    <div className="mt-14 mx-12">
      <DashboardHeading />

      <div className="grid grid-cols-9 mt-60">
        <div className="col-span-5">
          <Statistics />
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
