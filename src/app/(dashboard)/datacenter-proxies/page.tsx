import DashboardHeading from "@/modules/Dashboard/MainHeading";
import ProxyControlPanel from "@/modules/Proxies/ProxyControlPanel";

const DatacenterProxies = () => {
  return (
    <div>
      <DashboardHeading showRemainGb title="Datacenter Proxies" />
      <ProxyControlPanel />
    </div>
  );
};
export default DatacenterProxies;
