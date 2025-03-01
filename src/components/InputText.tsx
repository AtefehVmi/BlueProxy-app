"use client";

import React, { Ref, useState } from "react";
import { Field, Input, Description, Label } from "@headlessui/react";
import cn from "@/utils/cn";
import TextSm from "./Typography/TextSm";

type CustomProps = {
  ref?: Ref<HTMLInputElement>;
  error?: boolean;
  // success?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string | React.ReactNode;
  allocateSpaceForDescription?: boolean;
  labelAdorment?: string;
};

export type InputTextProps = CustomProps &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps>;

const InputText = (props: InputTextProps) => {
  const {
    className,
    disabled,
    fullWidth,
    error,
    // success,
    label,
    description,
    startAdornment,
    endAdornment,
    labelAdorment,
    allocateSpaceForDescription = false,
    onFocus,
    onBlur,
    ...rest
  } = props;

  const [focus, setFocus] = useState(false);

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
      "w-[316px] flex flex-col gap-1.5",
      fullWidth && "w-full",
      focus ? "text-black" : "text-grey",
      className
    ),
    label: cn(
      "text-sm font-medium text-black"
      // error && "text-others-o10",
      // success && "text-others-o9"
    ),
    description: cn(
      "text-sm font-normal",
      error && "text-red",
      // success && "text-others-o9",
      description ? "visible" : "invisible"
    ),
    inputWrapper: cn(
      "relative flex justify-center items-center py-4 rounded-md border border-solid border-borderGrey",
      focus
        ? "border-lightBlue shadow-input-focus"
        : "border-borderGrey shadow-input-normal"
    ),
    input: cn(
      "px-2.5 w-full h-full absolute font-medium text-sm leading-4 rounded-sm  bg-transparent focus:outline-none text-black",
      // disabled && "text-neutral-700",
      startAdornment && "pl-10",
      endAdornment && "pr-3"
    ),
    startAdornment: "absolute left-3",
    endAdornment: cn(
      "absolute right-2 text-black font-medium text-sm"
      // error && "text-others-o10",
      // success && "text-others-o9"
    ),
  };

  return (
    <Field className={classes.root}>
      {label && (
        <div className="flex justify-between items-center">
          <Label className={classes.label}>{label}</Label>
          {labelAdorment && (
            <TextSm className="text-lightBlue cursor-pointer">
              {labelAdorment}
            </TextSm>
          )}
        </div>
      )}
      <div className={classes.inputWrapper}>
        <span className={classes.startAdornment}>
          {startAdornment && startAdornment}
        </span>
        <Input
          type="text"
          className={classes.input}
          disabled={disabled}
          onFocus={handleFocusChange}
          onBlur={handleBlurChange}
          {...rest}
        />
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
