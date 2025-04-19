import FeaturesCard from "@/modules/RotatingResidential/FeaturesCard";
import Order from "@/modules/RotatingResidential/Order";
import FeaturesIcon from "public/icons/features.svg";
import SecurityIcon from "public/icons/security.svg";
import GlobeIcon from "public/icons/globe.svg";
import locationIcon from "public/icons/location.svg";
import ProtocolsIcon from "public/icons/protocols.svg";

const Purchase = () => {
  return (
    <div>
      <div className="flex flex-wrap gap-4 1700:gap-6">
        <FeaturesCard
          Icon={FeaturesIcon}
          title="Features"
          desc="World’s largest proxy network"
        />
        <FeaturesCard
          Icon={SecurityIcon}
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
        <FeaturesCard
          Icon={ProtocolsIcon}
          title="Multiple Protocols"
          desc="SOCKS5 & HTTPS Protocol"
        />
      </div>
      <Order />
    </div>
  );
};
export default Purchase;
