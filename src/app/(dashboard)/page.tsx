import DashboardContent from "@/modules/Dashboard/DashboardContent";
import EmailConfirm from "@/modules/Dashboard/EmailConfirm";
import DashboardHeading from "@/modules/Dashboard/MainHeading";

const Dashboard = () => {
  return (
    <div>
      <DashboardHeading className="hidden lg:flex" showLastLogin showRemainGb />
      <DashboardContent />
      <EmailConfirm />
    </div>
  );
};
export default Dashboard;
