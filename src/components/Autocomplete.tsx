/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { Ref, useState } from "react";
import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Description,
  Field,
  Label,
} from "@headlessui/react";
import ArrowDownIcon from "public/icons/chevron-selector-vertical.svg";
import Loader from "@/components/Loader";
import cn from "@/utils/cn";
import Lines from "public/icons/lines-inputs.svg";

type CustomProps<A, B> = {
  ref?: Ref<HTMLInputElement>;
  searchable?: boolean;
  error?: boolean;
  success?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  nextToStartAdronment?: boolean;
  endAdornment?: React.ReactNode;
  // variant: "outline";
  // colorVariant: "primary" | "secondary";
  label?: string;
  description?: string;
  allocateSpaceForDescription?: boolean;
  options: Option<A, B>[];
  value: A;
  onChange: ({ value, option }: { value: A; option?: Option<A, B> }) => void;
  borderLess?: boolean;
  left?: string;
};

export type AutocompleteProps<A, B> = CustomProps<A, B> &
  Omit<React.ComponentPropsWithoutRef<"input">, keyof CustomProps<A, B>>;

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint
const Autocomplete = <A extends string | number | null, B extends any>(
  props: AutocompleteProps<A, B>
) => {
  const {
    className,
    fullWidth,
    searchable = false,
    error,
    success,
    loading,
    startAdornment: startAdornmentProp,
    nextToStartAdronment = false,
    endAdornment: endAdornmentProp,
    // variant,
    // colorVariant,
    label,
    description,
    allocateSpaceForDescription = false,
    options,
    value,
    onChange,
    onFocus,
    onBlur,
    borderLess = false,
    disabled,
    ...rest
  } = props;

  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  const handleFocusChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(true);
    onFocus?.(event);
  };

  const handleBlurChange = (event: React.FocusEvent<HTMLInputElement>) => {
    setFocus(false);
    onBlur?.(event);
  };

  const filteredOptions =
    query === ""
      ? options
      : options.filter((option) => {
          return option.label.toLowerCase().includes(query.toLowerCase());
        });

  const classes = {
    root: cn("flex flex-col gap-2", fullWidth && "w-full", className),
    label: cn(
      "font-medium text-base w-fit",
      focus && "dark:text-foreground",
      error && "text-red2",
      success && ""
    ),
    description: cn(
      "text-sm font-normal text-others-o6",
      error && "text-red2",
      success && "",
      description ? "visible" : "invisible"
    ),
  };

  const selectedOption = filteredOptions.find(
    (option) => option.value === value
  );

  const startAdornment = startAdornmentProp || selectedOption?.icon;
  const endAdornment = endAdornmentProp || selectedOption?.icon;

  return (
    <Field className={classes.root}>
      {label && <Label className={classes.label}>{label}</Label>}
      <Combobox
        by="label"
        immediate
        value={selectedOption ?? null}
        onChange={(option) =>
          onChange({
            // @ts-expect-error unk
            value: option?.value ?? null,
            option: option ?? undefined,
          })
        }
        onClose={() => setQuery("")}
        virtual={{ options: filteredOptions }}
      >
        <div
          className={cn(
            "relative flex items-center rounded px-3 gap-2",
            "focus-within:border-lightBlue focus-within:shadow-input-focus dark:focus-within:border-lightBlue dark:focus-within:shadow-input-focus",
            disabled && "bg-[#FAFAFA] dark:bg-dark-200",
            !borderLess &&
              "border border-solid border-borderColor dark:border-border-dark-300",
            borderLess && "border-none focus:ring-0"
          )}
          onMouseDown={() => {
            inputRef.current?.focus();
          }}
        >
          {startAdornment && (
            <span
              className={cn(
                "text-textLightGrey text-xs font-medium",
                "flex items-center gap-3 whitespace-nowrap"
              )}
            >
              {startAdornment}
              {nextToStartAdronment && <Lines className="min-w-2.5 h-4" />}
            </span>
          )}

          <ComboboxInput
            ref={inputRef}
            autoComplete="off"
            aria-label="Assignee"
            readOnly={!searchable}
            className={cn(
              "flex-1 min-w-0 font-semibold text-xs focus:outline-none py-[7.15px]",
              "dark:bg-transparent",
              disabled && "bg-[#FAFAFA]",
              focus && "border-lightBlue dark:border-lightBlue",
              !searchable && "cursor-default caret-transparent"
            )}
            // @ts-expect-error ddd
            displayValue={(option) => option?.label}
            onChange={(event) => searchable && setQuery(event.target.value)}
            onFocus={handleFocusChange}
            onBlur={handleBlurChange}
            disabled={disabled}
            {...rest}
          />
          {endAdornment && (
            <span className="absolute right-3">{endAdornment}</span>
          )}
          <ComboboxButton
            ref={buttonRef}
            data-open={focus}
            className="group absolute inset-y-0 right-0 px-2.5"
          >
            {loading ? (
              <Loader />
            ) : (
              <ArrowDownIcon className="transition-transform duration-300 text-grey group-data-[open]:text-foreground group-data-[open]:rotate-180" />
            )}
          </ComboboxButton>
        </div>
        <ComboboxOptions
          anchor="bottom"
          transition
          className={cn(
            "md:!max-h-80 dark:text-dark-800 bg-white dark:bg-dark-300",
            "border border-solid border-borderGrey2 dark:border-dark-300",
            "z-40 w-[calc(var(--input-width)+26px)] rounded-b-[4px] text-sm font-normal [--anchor-gap:0.1rem] empty:invisible",
            "origin-top transition duration-200 ease-out empty:invisible data-[closed]:scale-95 data-[closed]:opacity-0",
            "data-[open]:border-lightBlue dark:data-[open]:border-lightBlue"
          )}
        >
          {({ option }) => (
            <ComboboxOption
              value={option}
              className="flex gap-2 justify-start items-center px-2 py-3 w-full cursor-pointer hover:bg-grey/10 border-b dark:border-[#2b2b2b]"
            >
              {option.icon && option.icon}
              {option.label}
            </ComboboxOption>
          )}
        </ComboboxOptions>
      </Combobox>
      {(allocateSpaceForDescription || description) && (
        <Description className={classes.description}>
          {description ? description : "allocateSpaceForDescription"}
        </Description>
      )}
    </Field>
  );
};

export default Autocomplete;
