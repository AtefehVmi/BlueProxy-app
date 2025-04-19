import ProxyControlPanel from "@/modules/RotatingResidential/ProxyControlPanel";
import PurchaseHistoryCard from "@/modules/RotatingResidential/PurchaseHistoryCard";

const Proxies = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 1700:grid-cols-3">
      <ProxyControlPanel />
      <PurchaseHistoryCard />
    </div>
  );
};
export default Proxies;
