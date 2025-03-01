import IspHeading from "@/modules/IspProxies/IspHeading";
import ProxyListCard from "@/modules/IspProxies/ProxyListCard";
import PurchaseCard from "@/modules/IspProxies/PurchaseCard";

const IspProxies = () => {
  return (
    <div>
      <IspHeading />
      <div className="flex mt-6 gap-6">
        <PurchaseCard />
        <ProxyListCard />
      </div>
    </div>
  );
};
export default IspProxies;
