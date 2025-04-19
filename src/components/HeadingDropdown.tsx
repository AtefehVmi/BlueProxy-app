"use client";

import ChevronSelectorIcon from "public/icons/chevron-selector-vertical.svg";
import SettingsIcon from "public/icons/settings-icon.svg";
import ChevronDownIcon from "public/icons/chevron-down-icon.svg";
import LogoutIcon from "public/icons/logout-icon.svg";
import { useEffect, useRef, useState } from "react";
import cn from "@/utils/cn";
import TextXs from "./Typography/TextXs";
import { logout } from "@/services/Api";

const HeadingDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);
  return (
    <div
      ref={dropdownRef}
      className="relative"
      onClick={() => setIsOpen(!isOpen)}
    >
      {!isOpen ? (
        <ChevronSelectorIcon className="cursor-pointer" />
      ) : (
        <ChevronDownIcon className="cursor-pointer" />
      )}

      {isOpen && (
        <div
          className={cn(
            "absolute top-6 right-0 py-1.5 px-1 rounded-md w-[8.44rem]",
            "bg-white dark:bg-dark-200 border border-borderGrey dark:border-border-dark-200 shadow-card-shadow"
          )}
        >
          <button
            onClick={() => {
              setActiveButton(1);
              logout();
            }}
            className={cn(
              "flex items-center gap-1.5 px-1.5 py-1 w-full rounded hover:bg-grey2",
              "dark:bg-dark-200 dark:hover:bg-dark-200/10",
              activeButton === 1
                ? "border border-borderGrey5 shadow-menu-dropdown"
                : ""
            )}
          >
            <LogoutIcon
              className={cn(
                activeButton === 1 ? "text-lightBlue" : "text-textLightGrey"
              )}
            />
            <TextXs
              className={cn(
                activeButton === 1 ? "text-foreground" : "text-textLightGrey"
              )}
            >
              Logout
            </TextXs>
          </button>

          <button
            onClick={() => setActiveButton(2)}
            className={cn(
              "flex items-center gap-1.5 px-1.5 py-1 w-full mt-1.5 rounded hover:bg-grey2",
              "dark:bg-dark-200 dark:hover:bg-dark-200/10",
              activeButton === 2
                ? "border border-borderGrey5 shadow-menu-dropdown"
                : ""
            )}
          >
            <SettingsIcon
              className={cn(
                activeButton === 2 ? "text-lightBlue" : "text-textLightGrey"
              )}
            />
            <TextXs
              className={cn(
                activeButton === 2 ? "text-foreground" : "text-textLightGrey"
              )}
            >
              Settings
            </TextXs>
          </button>
        </div>
      )}
    </div>
  );
};
export default HeadingDropdown;
