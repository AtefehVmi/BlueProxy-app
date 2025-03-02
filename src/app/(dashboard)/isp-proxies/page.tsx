import ProxyControlPanel from "@/modules/Proxies/ProxyControlPanel";
import ProxyHeading from "@/modules/Proxies/ProxyHeading";

const DatacenterProxies = () => {
  return (
    <div>
      <ProxyHeading title="Datacenter Proxies" />
      <ProxyControlPanel />
    </div>
  );
};
export default DatacenterProxies;
