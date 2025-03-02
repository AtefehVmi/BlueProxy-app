import DashboardHeading from "@/modules/Dashboard/MainHeading";
import ProxyControlPanel from "@/modules/Proxies/ProxyControlPanel";

const DatacenterProxies = () => {
  return (
    <div>
      <DashboardHeading showRemainGb title="ISP Proxies" />
      <ProxyControlPanel />
    </div>
  );
};
export default DatacenterProxies;
