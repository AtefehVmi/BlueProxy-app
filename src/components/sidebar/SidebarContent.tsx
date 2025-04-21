"use client";

import LogoIcon from "public/Logo.svg";
import DashboardIcon from "public/sidebar/dashboard-icon.svg";
import RotatingIcon from "public/sidebar/rotating-icon.svg";
import IspIcon from "public/sidebar/isp-icon.svg";
import DatacenterIcon from "public/sidebar/datacenter-icon.svg";
import InvoicesIcon from "public/sidebar/invoices-icon.svg";
import { usePathname } from "next/navigation";
import cn from "@/utils/cn";
import Link from "next/link";
import TextSm from "../Typography/TextSm";
import { logout } from "@/services/Api";
import LogoutIcon from "public/icons/logout-sidebar-icon.svg";
import LogoDarkIcon from "public/logo-dark.svg";
import { ROUTES } from "@/constants/routes";
import ThemeToggle from "../ThemeToggle";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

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

const SidebarContent = () => {
  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1];
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = resolvedTheme || theme;

  return (
    <div className="px-6 pt-11 h-[calc(100%_-_30px)] flex flex-col justify-between">
      <div>
        <Link href={ROUTES.DASHBOARD}>
          {mounted ? (
            currentTheme === "dark" ? (
              <LogoDarkIcon />
            ) : (
              <LogoIcon />
            )
          ) : null}
        </Link>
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

      <div className="flex items-center justify-between">
        <button
          className={cn(
            "flex gap-3 cursor-pointer items-center px-4 py-2.5 rounded",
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
  );
};
export default SidebarContent;
