import DashboardHeading from "@/modules/Dashboard/MainHeading";
import ProxyCard from "@/modules/Dashboard/ProxyCard";
import Statistics from "@/modules/Dashboard/Statistics";
import RotatingIcon from "public/icons/rotating-small.svg";
import IspIcon from "public/icons/isp-small.svg";
import DatacenterIcon from "public/icons/datacenter-small.svg";
import ProxyDataUtilCard from "@/modules/Dashboard/ProxyDataUtilCard";
import DataUsageCard from "@/modules/Dashboard/DataUsageCard";

const Dashboard = () => {
  return (
    <div>
      <DashboardHeading showLastLogin showRemainGb />

      <div className="grid grid-cols-1 lg:grid-cols-9 mt-60 gap-4 1420:gap-12">
        <div className="flex flex-col col-span-5">
          <Statistics className="" />

          <div className="mt-10 1420:mt-75">
            <ProxyCard
              bookmark
              href=""
              Icon={RotatingIcon}
              title="Rotating Residential Proxies"
              desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
              usecases={[
                "Dedicated Private Pool",
                "API for Stats",
                "Gather any Data",
              ]}
            />
            <ProxyCard
              className="mt-10"
              href=""
              Icon={IspIcon}
              title="ISP Proxies"
              desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
              usecases={[
                "Static residential IP addresses",
                "Brand Protection",
                "SERP Scraping",
              ]}
            />
            <ProxyCard
              className="mt-10"
              href=""
              Icon={DatacenterIcon}
              title="Datacenter Proxies"
              desc="Residential proxies are IP addresses provided by Internet Service Providers to homeowners."
              usecases={[
                "Fastest Datacenter IPs",
                "High capability proxies",
                "99.9% network uptime guarantee",
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col col-span-4 gap-4">
          <ProxyDataUtilCard />
          <DataUsageCard />
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
