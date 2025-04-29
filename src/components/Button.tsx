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
        "bg-deepBlue text-white py-1.5 rounded-md hover:bg-white disabled:opacity-80 shadow-button",
        "border border-deepBlue dark:border-none",
        "dark:bg-primary-dark dark:shadow-none hover:text-deepBlue",
        "hover:shadow-none dark:hover:text-white hover:border hover:border-deepBlue dark:hover:border-none",
        "dark:hover:bg-primary-dark/70"
      ),
    variant === "outlined" &&
      cn(
        "py-2.5 transition duration-150 active:translate-y-0.5 active:shadow-none rounded-md shadow-outlined-button",
        "border border-borderGrey3 dark:border-border-dark-300",
        "bg-white dark:bg-dark-300 hover:bg-gray-100 dark:hover:bg-dark-300/80"
      ),
    variant === "primaryBig" &&
      cn(
        "bg-deepBlue text-white py-2.5 rounded-md disabled:opacity-80 shadow-button px-5",
        "border border-deepBlue dark:border-none",
        "hover:bg-white hover:text-deepBlue hover:shadow-none",
        "dark:hover:bg-primary-dark/70 dark:hover:text-white dark:hover:shadow-none dark:hover:border-none",
        "dark:bg-primary-dark dark:shadow-none ",
        "active:bg-darkBlue3 active:text-white disabled:opacity-50"
      ),
    variant === "secondary" &&
      cn(
        "px-6 py-2 rounded-md shadow-outlined-button bg-borderGrey2 text-sm font-medium text-grey6 hover:bg-white border dark:border-none border-borderGrey2",
        "dark:bg-dark-200 dark:shadow-none dark:text-white disabled:opacity-50",
        "dark:hover:bg-black dark:hover:border-none dark:active:bg-dark-300 hover:border-[#dedede]"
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
