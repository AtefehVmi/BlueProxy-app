import PurchaseControlPanel from "@/modules/Proxies/PurchaseControlPanel";
import FeaturesCard from "@/modules/RotatingResidential/FeaturesCard";
import FeaturesIcon from "public/icons/features.svg";
// import GlobeIcon from "public/icons/globe.svg";
// import locationIcon from "public/icons/location.svg";
import ProtocolsIcon from "public/icons/protocols.svg";

const ISPProxies = () => {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex flex-wrap gap-4 2xl:gap-6">
        <FeaturesCard
          Icon={FeaturesIcon}
          title="Private IP"
          desc="Exclusive, non-shared addresses"
        />
        <FeaturesCard
          Icon={FeaturesIcon}
          title="UDP Support"
          desc="Fast packet-based transfers"
        />
        <FeaturesCard
          Icon={ProtocolsIcon}
          title="Unlimited Traffic"
          desc="No limits or throttling"
        />
        <FeaturesCard
          Icon={ProtocolsIcon}
          title="HTTP/S & SOCKS5"
          desc="Flexible protocol options"
        />
      </div>

      <PurchaseControlPanel id={2} type="isp" />
    </div>
  );
};
export default ISPProxies;
