import DashboardHeading from "@/modules/Dashboard/MainHeading";
import ProxyControlPanel from "@/modules/Proxies/ProxyControlPanel";

const ISPProxies = () => {
  return (
    <div>
      <DashboardHeading showRemainGb title="ISP Proxies" />
      <ProxyControlPanel type="isp" />
    </div>
  );
};
export default ISPProxies;
