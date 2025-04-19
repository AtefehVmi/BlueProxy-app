import PurchaseControlPanel from "@/modules/Proxies/PurchaseControlPanel";
import FeaturesCard from "@/modules/RotatingResidential/FeaturesCard";
import FeaturesIcon from "public/icons/features.svg";
import GlobeIcon from "public/icons/globe.svg";
import locationIcon from "public/icons/location.svg";
import ProtocolsIcon from "public/icons/protocols.svg";

const Datacenter = () => {
  return (
    <div>
      <div className="flex flex-wrap gap-4 2xl:gap-6">
        <FeaturesCard
          Icon={FeaturesIcon}
          title="Features"
          desc="World’s largest proxy network"
        />
        <FeaturesCard
          Icon={ProtocolsIcon}
          title="Enterprise Security"
          desc="End-to-end SSL encryption"
        />
        <FeaturesCard
          Icon={GlobeIcon}
          title="195 Countries"
          desc="Complete global coverage"
        />
        <FeaturesCard
          Icon={locationIcon}
          title="City Targeting"
          desc="Precise location control"
        />
      </div>

      <PurchaseControlPanel type="datacenter" />
    </div>
  );
};
export default Datacenter;
