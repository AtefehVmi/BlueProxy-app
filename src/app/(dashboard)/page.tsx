import DashboardContent from "@/modules/Dashboard/DashboardContent";
import DashboardHeading from "@/modules/Dashboard/MainHeading";

const Dashboard = () => {
  return (
    <div>
      <DashboardHeading className="hidden lg:flex" showLastLogin showRemainGb />
      <DashboardContent />
    </div>
  );
};
export default Dashboard;
