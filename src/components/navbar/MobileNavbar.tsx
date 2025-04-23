"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Logo from "public/logo-mobile.png";
import BarIcon from "public/icons/bars.svg";
import ProfileIcon from "public/icons/profile.svg";
import Balance from "./Balance";
import { useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const MobileNavbar = ({ className }: { className?: string }) => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header
      className={cn(
        className,
        "h-[72px] border-b border-borderGrey dark:border-dark-300",
        "flex items-center justify-between px-4 py-4"
      )}
    >
      <div className="flex items-center gap-3">
        <Link href={ROUTES.DASHBOARD}>
          <Image src={Logo} alt="logo" quality={100} />
        </Link>
        <div
          onClick={() => setOpenMenu(!openMenu)}
          className="bg-grey2 dark:bg-dark-300 rounded"
        >
          <BarIcon className="m-2" />
        </div>
        {openMenu && <HamburgerMenu setCloseMenu={() => setOpenMenu(false)} />}
      </div>

      <div className="flex items-center gap-3">
        <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
          <ProfileIcon />
        </div>

        <Balance />
      </div>
    </header>
  );
};
export default MobileNavbar;
