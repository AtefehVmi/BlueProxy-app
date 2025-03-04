"use client";

import LogoIcon from "public/Logo.svg";
import DashboardIcon from "public/sidebar/dashboard-icon.svg";
import RotatingIcon from "public/sidebar/rotating-icon.svg";
import IspIcon from "public/sidebar/isp-icon.svg";
import DatacenterIcon from "public/sidebar/datacenter-icon.svg";
import ProfileIcon from "public/sidebar/profile-icon.svg";
import InvoicesIcon from "public/sidebar/invoices-icon.svg";
import { usePathname } from "next/navigation";
import cn from "@/utils/cn";
import Link from "next/link";
import TextSm from "../Typography/TextSm";

const SIDEBAR_ITEMS = [
  { name: "Dashboard", href: "/", icon: DashboardIcon },
  {
    name: "Rotating Residential",
    href: "/rotating-residential/purchase",
    icon: RotatingIcon,
    matchSegment: "rotating-residential",
  },
  { name: "ISP Proxies", href: "/isp-proxies", icon: IspIcon },
  {
    name: "Datacenter Proxies",
    href: "/datacenter-proxies",
    icon: DatacenterIcon,
  },
];

const SidebarContent = () => {
  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1];

  return (
    <div className="px-6 pt-11">
      <LogoIcon />
      <div className="mt-10 flex flex-col gap-9">
        <ul className="flex flex-col gap-5">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive =
              item.matchSegment === firstSegment || // Match custom segment
              pathname === item.href ||
              pathname.startsWith(item.href + "/");

            return (
              <li key={item.name}>
                <Link
                  className={cn(
                    "flex items-center gap-3 px-4 py-2.5 rounded cursor-pointer",
                    isActive ? "text-white bg-activeBg" : "text-grey"
                  )}
                  href={item.href}
                >
                  <item.icon />
                  <TextSm>{item.name}</TextSm>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="h-px w-full bg-lightGrey"></div>

        <ul className="flex flex-col gap-5 text-sm leading-4 font-medium text-grey">
          <li>
            <Link
              className={cn(
                "flex gap-3 cursor-pointer items-center px-4 py-2.5 rounded",
                pathname.includes("/profile")
                  ? "text-white bg-activeBg"
                  : "text-grey"
              )}
              href={"/profile"}
            >
              <ProfileIcon />
              <p>Profile</p>
            </Link>
          </li>
          <li>
            <Link
              className={cn(
                "flex gap-3 cursor-pointer items-center px-4 py-2.5 rounded",
                pathname.includes("/invoices")
                  ? "text-white bg-activeBg"
                  : "text-grey"
              )}
              href={"/invoices"}
            >
              <InvoicesIcon />
              <p>User Invoices</p>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default SidebarContent;
