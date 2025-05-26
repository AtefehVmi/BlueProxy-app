"use client";

import React, { Ref, useState, useEffect, useRef } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import EyeIcon from "public/auth/eye-off.svg";
import EyeOnIcon from "public/auth/eye.svg";
import cn from "@/utils/cn";
import Lines from "public/icons/lines-inputs.svg";
import useDisclosure from "@/hooks/useDisclosure";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  startAdornmentSecondary?: React.ReactNode;
  nextToStartAdronment?: boolean;
  endAdornment?: React.ReactNode;
  label?: string;
  labelTextNextToLabel?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
  labelAdorment?: React.ReactNode;
  startAdornmentClassName?: string;
  paddingY?: "py-4" | "py-5" | "py-6";
  searchBar?: boolean;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const PasswordInput = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    label,
    labelTextNextToLabel,
    description,
    nextToStartAdronment,
    startAdornment,
    startAdornmentSecondary,
    endAdornment,
    labelAdorment,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    startAdornmentClassName,
    paddingY = "py-4", // Default to py-4
    searchBar = false,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);
  const startAdornmentRef = useRef<HTMLSpanElement | null>(null);
  const startAdornmentSecondaryRef = useRef<HTMLSpanElement | null>(null);
  const [startAdornmentWidth, setStartAdornmentWidth] = useState(0);
  const [startAdornmentSecondaryWidth, setStartAdornmentSecondaryWidth] =
    useState(0);

  const { isOpen, onToggle } = useDisclosure();

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  // Calculate widths of adornments when they are rendered
  useEffect(() => {
    if (startAdornmentRef.current) {
      setStartAdornmentWidth(startAdornmentRef.current.offsetWidth);
    }
    if (startAdornmentSecondaryRef.current) {
      setStartAdornmentSecondaryWidth(
        startAdornmentSecondaryRef.current.offsetWidth
      );
    }
  }, [startAdornment, startAdornmentSecondary]);

  const classes = {
    root: cn(
      "w-[316px] flex flex-col gap-1.5",
      fullWidth && "w-full",
      focus ? "text-foreground" : "text-grey",
      className
    ),
    label: cn(
      "text-base font-medium text-foreground",
      error ? "text-red2" : ""
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-red2",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex items-center dark:bg-dark-300 dark:shadow-none",
      searchBar
        ? "border-none border-0 shadow-none bg-transparent p-0"
        : paddingY,
      "rounded-md border border-solid border-borderGrey dark:border-border-dark-300",
      focus
        ? "border-lightBlue shadow-input-focus dark:border-lightBlue dark:shadow-input-focus"
        : "border-borderGrey shadow-input-normal",
      error ? "border-red2 dark:border-red2 shadow-error dark:shadow-error" : ""
    ),
    input: cn(
      "px-2.5 w-full h-full absolute font-medium text-sm leading-4 rounded-sm bg-transparent focus:outline-none text-foreground",
      startAdornment && "pl-10",
      startAdornmentSecondary && "pl-24",
      startAdornmentClassName,
      endAdornment && "pr-3"
    ),
    searchInput: cn(
      "w-full h-full pl-10 pr-3 py-2.5 rounded-md bg-grey2 text-base leading-4 font-medium text-textLightGrey focus:outline-none text-foreground",
      disabled && "cursor-not-allowed opacity-50",
      "border-none shadow-none"
    ),
    startAdornment: cn(
      "absolute left-3 text-sm font-medium text-textLightGrey",
      startAdornmentClassName
    ),
    startAdornmentSecondary:
      "absolute left-3 text-sm font-medium text-textLightGrey",
    endAdornment: cn("absolute right-1 text-foreground font-medium text-sm"),
  };

  // Dynamically calculate the left position of nextToStartAdornment
  const paddingAdjustment = 20;

  const nextToStartAdornmentLeft =
    startAdornmentWidth + startAdornmentSecondaryWidth + paddingAdjustment;

  return (
    <Field className={classes.root}>
      {label && (
        <div className="flex justify-between items-center">
          <div>
            <Label className={classes.label}>{label}</Label>
            {labelTextNextToLabel && (
              <span className="ml-2 text-sm text-textLightGrey fomt">
                {labelTextNextToLabel}
              </span>
            )}
          </div>
          {labelAdorment && (
            <div className="text-lightBlue cursor-pointer">{labelAdorment}</div>
          )}
        </div>
      )}
      <div className={classes.inputWrapper}>
        <span ref={startAdornmentRef} className={classes.startAdornment}>
          {startAdornment && startAdornment}
        </span>
        <span
          ref={startAdornmentSecondaryRef}
          className={classes.startAdornmentSecondary}
        >
          {startAdornmentSecondary && startAdornmentSecondary}
        </span>
        {nextToStartAdronment && (
          <div
            className="absolute"
            style={{ left: `${nextToStartAdornmentLeft}px` }}
          >
            <Lines className="h-4 w-auto" />
          </div>
        )}
        <Input
          autoComplete={rest.autoComplete ?? "new-password"}
          type={isOpen ? "text" : "password"}
          className={classes.input}
          disabled={disabled}
          onFocus={handleFocusChange}
          onBlur={handleBlurChange}
          {...rest}
        />
        <span className={classes.endAdornment}>
          <span className="select-none">
            {isOpen ? (
              <EyeOnIcon className="cursor-pointer" onClick={onToggle} />
            ) : (
              <EyeIcon className="cursor-pointer" onClick={onToggle} />
            )}
          </span>
          {endAdornment && endAdornment}
        </span>
      </div>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          {description ? description : "allocateSpaceForDescription"}
        </Description>
      )}
    </Field>
  );
};

export default PasswordInput;
