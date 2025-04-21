import Link, { LinkProps } from "next/link";
import React from "react";
import Loader from "./Loader";
import { UrlObject } from "url";
import cn from "@/utils/cn";

type Url = string | UrlObject;

type CustomProps = {
  variant?: "primary" | "outlined" | "primaryBig" | "secondary";
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  Icon?: React.ElementType;
  children?: React.ReactNode;
  RightIcon?: React.ElementType;
};

// Define the props for the anchor tag
type AnchorProps = CustomProps & Omit<LinkProps, keyof CustomProps | "href">;

// Define the props for the button tag
type ButtonProps = CustomProps &
  Omit<React.ComponentProps<"button">, keyof CustomProps>;

// Define the conditional props type
type PropsType =
  | ({ href: Url } & AnchorProps) // If href is provided, only AnchorProps are allowed
  | ({ href?: undefined } & ButtonProps); // If href is undefined, only ButtonProps are allowed

const Button = ({
  href,
  variant = "primary",
  className,
  Icon,
  RightIcon,
  children,
  loading,
  disabled,
  ...props
}: PropsType) => {
  const baseStyle =
    "flex items-center justify-center gap-2.5 text-center px-2 text-sm leading-4 font-medium disabled:cursor-not-allowed";

  const variantStyle = cn(
    variant === "primary" &&
      cn(
        "bg-deepBlue text-white py-1.5 rounded-md disabled:opacity-50 shadow-button",
        "dark:bg-primary-dark dark:shadow-dark-button",
        "dark:hover:bg-black dark:hover:border dark:hover:border-primary-dark dark:hover:shadow-none dark:hover:text-primary-dark",
        "hover:shadow-none hover:bg-white hover:border hover:border-deepBlue hover:text-deepBlue",
        "active:bg-darkBlue3 active:text-white"
      ),
    variant === "outlined" &&
      cn(
        "bg-white py-2.5 hover:bg-gray-100 border border-borderGrey3 rounded-md shadow-outlined-button",
        "dark:bg-dark-300 dark:border-none dark:shadow-dark-button"
      ),
    variant === "primaryBig" &&
      cn(
        "bg-deepBlue text-white py-2.5 rounded-md shadow-button px-5 disabled:opacity-50",
        "dark:bg-primary-dark dark:shadow-dark-button",
        "hover:shadow-none hover:bg-white hover:text-deepBlue hover:border hover:border-deepBlue",
        "dark:hover:bg-black dark:hover:border dark:hover:border-primary-dark dark:hover:shadow-none dark:hover:text-primary-dark",
        "active:bg-darkBlue3 active:text-white"
      ),
    variant === "secondary" &&
      cn(
        "px-6 py-2 rounded-md shadow-outlined-button bg-borderGrey2 text-sm font-medium text-grey6",
        "dark:bg-dark-200 dark:shadow-info-button dark:text-white",
        "dark:hover:bg-black dark:hover:border dark:hover:border-dark-200 dark:active:bg-dark-300",
        "hover:bg-white hover:border hover:border-[#dedede] disabled:opacity-50"
      )
  );

  const isDisabled = loading || disabled;

  if (href) {
    return (
      <Link
        href={href}
        className={cn(baseStyle, variantStyle, className)}
        {...(props as AnchorProps)}
      >
        {Icon && <Icon />}
        {children}
        {RightIcon && <RightIcon />}
      </Link>
    );
  }

  return (
    <button
      className={cn(baseStyle, variantStyle, className)}
      disabled={isDisabled}
      {...(props as ButtonProps)}
    >
      {Icon && <Icon />}
      {children}
      {RightIcon && <RightIcon />}
      {loading && <Loader />}
    </button>
  );
};

export default Button;
