"use client";

import ProxyCard from "@/modules/Dashboard/ProxyCard";
import Statistics from "@/modules/Dashboard/Statistics";
import RotatingIcon from "public/icons/rotating-small.svg";
import IspIcon from "public/icons/isp-small.svg";
import DatacenterIcon from "public/icons/datacenter-small.svg";
import ProxyDataUtilCard from "@/modules/Dashboard/ProxyDataUtilCard";
import DataUsageCard from "@/modules/Dashboard/DataUsageCard";
import { ROUTES } from "@/constants/routes";
import { useState } from "react";

const filterData: string[] = ["day", "week", "month"];

const DashboardContent = () => {
  const [activeFilter, setActiveFilter] = useState<string>(filterData[2]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 1700:grid-cols-9 mt-60 1420:mt-10 1700:mt-60 gap-4 1420:gap-5 1700:gap-12">
      <div className="flex flex-col lg:col-span-7 1700:col-span-5">
        <Statistics activeFilter={activeFilter} />
        <div className="mt-5 1420:mt-6 1700:mt-12">
          <ProxyCard
            bookmark
            href={ROUTES.ROTATING_RESIDENTIAL}
            Icon={RotatingIcon}
            title="Rotating Residential Proxies"
            desc="Rotate through pools of real-home IPs to stay undetected and avoid blocks."
            usecases={[
              "Dedicated Private Pool",
              "API for Stats",
              "Gather any Data",
            ]}
          />
          <ProxyCard
            className="mt-5 1700:mt-10"
            href={ROUTES.ISP}
            Icon={IspIcon}
            title="ISP Proxies"
            desc="Assign static, ISP-backed IP addresses for stable, long-term connections."
            usecases={[
              "Static residential IP addresses",
              "Brand Protection",
              "SERP Scraping",
            ]}
          />
          <ProxyCard
            className="mt-5 1700:mt-10"
            href={ROUTES.DATACENTER}
            Icon={DatacenterIcon}
            title="Datacenter Proxies"
            desc="Leverage high-speed, low-latency IPs hosted in Tier-1 datacenters."
            usecases={[
              "Fastest Datacenter IPs",
              "High capability proxies",
              "99.9% network uptime guarantee",
            ]}
          />
        </div>
      </div>

      <div className="flex flex-col lg:col-span-5 1700:col-span-4 gap-4">
        <ProxyDataUtilCard />
        <DataUsageCard
          filterData={filterData}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>
    </div>
  );
};
export default DashboardContent;
