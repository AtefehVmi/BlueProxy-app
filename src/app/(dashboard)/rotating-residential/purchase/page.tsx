import FeaturesCard from "@/modules/RotatingResidential/FeaturesCard";
import Order from "@/modules/RotatingResidential/Order";
import FeaturesIcon from "public/icons/features.svg";
// import SecurityIcon from "public/icons/security.svg";
import GlobeIcon from "public/icons/globe.svg";
import locationIcon from "public/icons/location.svg";
import ProtocolsIcon from "public/icons/protocols.svg";

const Purchase = () => {
  return (
    <div>
      <div className="flex flex-wrap gap-4 1700:gap-6">
        <FeaturesCard
          Icon={FeaturesIcon}
          title="Massive Pool"
          desc="90M+ real home IPs"
        />
        <FeaturesCard
          Icon={locationIcon}
          title="Precise Targeting"
          desc="Country, State, and City targeting"
        />
        <FeaturesCard
          Icon={GlobeIcon}
          title="195 Countries"
          desc="Complete global coverage"
        />
        <FeaturesCard
          Icon={ProtocolsIcon}
          title="Flexible Sessions"
          desc="Rotating and Sticky sessions"
        />
      </div>
      <Order />
    </div>
  );
};
export default Purchase;
