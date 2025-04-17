"use client";

import React, { Ref, useState, useRef } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import cn from "@/utils/cn";
import Lines from "public/icons/lines-inputs.svg";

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
  labelAdorment?: string;
  startAdornmentClassName?: string;
  paddingY?: string;
  searchBar?: boolean;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const InputText = (props: InputTextProps) => {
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
    paddingY = "py-2", // Default to py-4
    searchBar = false,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);
  const startAdornmentRef = useRef<HTMLSpanElement | null>(null);
  const startAdornmentSecondaryRef = useRef<HTMLSpanElement | null>(null);

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  const classes = {
    root: cn(
      "w-full flex flex-col gap-2",
      fullWidth && "w-full",
      focus ? "text-black" : "text-grey",
      className
    ),
    label: cn("text-base font-medium text-black"),
    description: cn(
      "text-sm font-normal",
      error && "text-red",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex items-center gap-3",
      searchBar
        ? "border-none border-0 shadow-none bg-transparent p-0"
        : paddingY,
      "rounded border border-solid border-borderGrey",
      focus
        ? "border-lightBlue shadow-input-focus"
        : "border-borderGrey shadow-input-normal"
    ),
    input: cn(
      "px-2.5 w-full h-full font-medium text-sm leading-4 rounded-sm bg-transparent focus:outline-none text-black",
      startAdornmentClassName,
      endAdornment && "pr-3"
    ),
    searchInput: cn(
      "w-full h-full pr-3 py-2.5 rounded-md bg-grey2 text-base leading-4 font-medium text-textLightGrey focus:outline-none text-black",
      disabled && "cursor-not-allowed opacity-50",
      "border-none shadow-none"
    ),
    startAdornment: cn(
      "pl-3 text-sm font-medium text-textLightGrey",
      startAdornmentClassName
    ),
    startAdornmentSecondary: "text-sm font-medium text-textLightGrey",
    endAdornment: cn("absolute right-1 text-black font-medium text-sm"),
  };

  // Dynamically calculate the left position of nextToStartAdornment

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
            <span className="text-lightBlue cursor-pointer">
              {labelAdorment}
            </span>
          )}
        </div>
      )}
      <div className={classes.inputWrapper}>
        {startAdornment && (
          <span
            ref={startAdornmentRef}
            className={cn(classes.startAdornment, "flex items-center gap-3")}
          >
            {startAdornment}
          </span>
        )}
        {startAdornmentSecondary && (
          <span
            ref={startAdornmentSecondaryRef}
            className={classes.startAdornmentSecondary}
          >
            {startAdornmentSecondary}
          </span>
        )}
        {nextToStartAdronment && (
          <div>
            <Lines className="h-4 min-w-2" />
          </div>
        )}

        {searchBar ? (
          <Input
            className={classes.searchInput}
            type="text"
            disabled={disabled}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            {...rest}
          />
        ) : (
          <Input
            type="text"
            className={classes.input}
            disabled={disabled}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            {...rest}
          />
        )}
        <span className={classes.endAdornment}>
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

export default InputText;
