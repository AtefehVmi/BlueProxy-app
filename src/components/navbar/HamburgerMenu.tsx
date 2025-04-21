"use client";

import Image from "next/image";
import Logo from "public/logo-mobile.png";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import cn from "@/utils/cn";
import Balance from "./Balance";
import CrossIcon from "public/icons/cross-small.svg";
import ProfileIcon from "public/icons/profile.svg";
import Link from "next/link";
import TextSm from "../Typography/TextSm";
import DashboardIcon from "public/sidebar/dashboard-icon.svg";
import RotatingIcon from "public/sidebar/rotating-icon.svg";
import IspIcon from "public/sidebar/isp-icon.svg";
import DatacenterIcon from "public/sidebar/datacenter-icon.svg";
import InvoicesIcon from "public/sidebar/invoices-icon.svg";
import { logout } from "@/services/Api";
import LogoutIcon from "public/icons/logout-sidebar-icon.svg";
import ThemeToggle from "../ThemeToggle";

interface HamburgerMenuProps {
  setCloseMenu: () => void;
}

const SIDEBAR_ITEMS = [
  { name: "Dashboard", href: "/", icon: DashboardIcon },
  {
    name: "Rotating Residential",
    href: "/rotating-residential/purchase",
    icon: RotatingIcon,
    matchSegment: "rotating-residential",
  },
  {
    name: "ISP Proxies",
    href: "/isp-proxies/purchase",
    icon: IspIcon,
    matchSegment: "isp-proxies",
  },
  {
    name: "Datacenter Proxies",
    href: "/datacenter-proxies/purchase",
    icon: DatacenterIcon,
    matchSegment: "datacenter-proxies",
  },
];

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ setCloseMenu }) => {
  const pathname = usePathname();
  const [currentRoute, setCurrentRoute] = useState(pathname);
  const firstSegment = pathname.split("/")[1];

  useEffect(() => {
    if (pathname === currentRoute) return;

    if (pathname !== currentRoute) {
      setCloseMenu();
      setCurrentRoute(pathname);
    }
  }, [currentRoute, pathname, setCloseMenu]);

  return (
    <div className="absolute transform h-screen overflow-y-auto z-50 top-0 left-0 bg-white dark:bg-dark-200 w-screen pb-6">
      <div className="flex flex-col justify-between h-screen">
        <div>
          <header
            className={cn(
              "h-[72px] border-b border-borderGrey dark:border-dark-300",
              "flex items-center justify-between px-4"
            )}
          >
            <div className="flex items-center gap-3">
              <Image src={Logo} alt="logo" quality={100} />
              <div
                className="bg-grey2 dark:bg-dark-300 rounded"
                onClick={setCloseMenu}
              >
                <CrossIcon className="m-2" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
                <ProfileIcon />
              </div>

              <Balance />
            </div>
          </header>

          <div className="pt-7 flex flex-col gap-9 px-4">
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
                        isActive
                          ? "text-white bg-activeBg dark:bg-darkActiveBg"
                          : "text-grey"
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
                    pathname.includes("/invoices")
                      ? "text-white bg-activeBg dark:bg-darkActiveBg"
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

        <div className="flex items-center justify-between px-8">
          <button
            className={cn(
              "flex gap-3 cursor-pointer items-center rounded",
              "text-grey text-sm leading-4 font-medium"
            )}
            onClick={() => logout()}
          >
            <LogoutIcon />
            Logout
          </button>

          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
