import DashboardHeading from "@/modules/Dashboard/MainHeading";
import ProxyControlPanel from "@/modules/Proxies/ProxyControlPanel";

const DatacenterProxies = () => {
  return (
    <div>
      <DashboardHeading showRemainGb title="Datacenter Proxies" />
      <ProxyControlPanel type="datacenter" />
    </div>
  );
};
export default DatacenterProxies;
