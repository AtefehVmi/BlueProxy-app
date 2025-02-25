import FeaturesIcon from "public/icons/features.svg";
import SecurityIcon from "public/icons/security.svg";
import GlobeIcon from "public/icons/globe.svg";
import locationIcon from "public/icons/location.svg";
import ProtocolsIcon from "public/icons/protocols.svg";
import FeaturesCard from "./FeaturesCard";

const Features = () => {
  return (
    <div className="flex flex-wrap gap-6">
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
  );
};
export default Features;
