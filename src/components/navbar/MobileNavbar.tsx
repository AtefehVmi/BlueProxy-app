"use client";

import cn from "@/utils/cn";
import Image from "next/image";
import Logo from "public/logo-mobile.png";
import BarIcon from "public/icons/bars.svg";
import ProfileIcon from "public/icons/profile.svg";
import GiftIcon from "public/icons/gift.svg";
import Balance from "./Balance";
import { useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import Link from "next/link";
import { ROUTES } from "@/constants/routes";
import useDisclosure from "@/hooks/useDisclosure";
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants/keys";
import { getTrialDetails } from "@/services/Api";
import Button from "../Button";
import ConfirmationModal from "@/modules/ConfirmationModal";

const MobileNavbar = ({ className }: { className?: string }) => {
  const [openMenu, setOpenMenu] = useState(false);

  const {
    isOpen: trialOpen,
    onOpen: trialOnOpen,
    onClose: trialClose,
  } = useDisclosure();

  const { data: trialDetails } = useQuery({
    queryKey: QUERY_KEYS.TRIAL_DETAILS,
    queryFn: getTrialDetails,
  });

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
        {trialDetails?.used_trial && !trialDetails.is_redeemed && (
          <div>
            <Button className="!gap-2 py-2.5 !px-2.5" onClick={trialOnOpen}>
              <GiftIcon />
            </Button>
            <ConfirmationModal
              controllable
              shouldOpen={trialOpen}
              afterClose={trialClose}
            />
          </div>
        )}
        <div className="bg-darkBlue w-10 h-10 rounded-full flex items-center justify-center">
          <ProfileIcon />
        </div>

        <Balance />
      </div>
    </header>
  );
};
export default MobileNavbar;
