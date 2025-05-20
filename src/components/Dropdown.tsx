/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Select, {
  components,
  GroupBase,
  Props as SelectProps,
  StylesConfig,
} from "react-select";
import ArrowDownIcon from "public/icons/chevron-selector-vertical.svg";
import Loader from "@/components/Loader";
import cn from "@/utils/cn";
import Lines from "public/icons/lines-inputs.svg";
import { useTheme } from "next-themes";
import { useMemo } from "react";

export type Option<A, B> = {
  value: A;
  label: string;
  icon?: React.ReactNode;
  extra?: B;
};

type CustomProps<A, B> = {
  searchable?: boolean;
  error?: boolean;
  success?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  startAdornment?: React.ReactNode;
  nextToStartAdronment?: boolean;
  endAdornment?: React.ReactNode;
  label?: string;
  description?: string;
  allocateSpaceForDescription?: boolean;
  options: Option<A, B>[];
  value: A;
  onChange: ({ value, option }: { value?: A; option?: Option<A, B> }) => void;
  borderLess?: boolean;
  left?: string;
  disabled?: boolean;
};

export type DropdownProps<A, B> = CustomProps<A, B> &
  Omit<
    SelectProps<Option<A, B>, false, GroupBase<Option<A, B>>>,
    keyof CustomProps<A, B>
  >;

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-constraint
const Dropdown = <A extends string | number | null, B extends any>(
  props: DropdownProps<A, B>
) => {
  const {
    fullWidth,
    searchable = false,
    error,
    success,
    loading,
    startAdornment: startAdornmentProp,
    nextToStartAdronment = false,
    endAdornment: endAdornmentProp,
    label,
    description,
    allocateSpaceForDescription = false,
    options,
    value,
    onChange,
    borderLess = false,
    className,
    disabled,
    ...rest
  } = props;

  const selectedOption = options.find((o) => o.value === value) ?? null;
  const startAdornment = startAdornmentProp || selectedOption?.icon;
  const endAdornment = endAdornmentProp || selectedOption?.icon;
  const { resolvedTheme } = useTheme();

  const styles = useMemo<StylesConfig<Option<A, B>, false>>(() => {
    const isDark = resolvedTheme === "dark";

    return {
      control: (base) => ({
        ...base,
        backgroundColor: "transparent",
        border: "none",
        boxShadow: "none",
        padding: "0 0.5rem",
        minHeight: "unset",
        fontSize: "0.75rem",
        fontWeight: 600,
        cursor: searchable ? "text" : "pointer",
      }),
      valueContainer: (base) => ({
        ...base,
        padding: "0.4rem 0",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        flexWrap: "nowrap",
      }),
      dropdownIndicator: (base, state) => ({
        ...base,
        padding: "0.25rem",
        transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "none",
        transition: "transform 0.2s ease",
      }),
      input: (base) => ({
        ...base,
        margin: 0,
        padding: 0,
        color: isDark ? "#fff" : "#000",
        cursor: "text",
        maxWidth: "100%",
        flex: "1 1 auto",
        overflow: "visible",
      }),

      indicatorSeparator: () => ({ display: "none" }),
      menu: (base) => ({
        ...base,
        zIndex: 100,
        border: `1px solid #1290FF`,
        boxShadow:
          "0px 11px 9px -12px #C5C5C540, 0px 0px 0px 2px #1290FF4D, 0px 12px 7.2px -10px #1290FF40",
        backgroundColor: isDark ? "#2B2B2B" : "#fff",
        fontSize: "0.875rem",
        borderRadius: "0 0 4px 4px",
        marginTop: 0,
      }),
      option: (base, state) => ({
        ...base,
        backgroundColor:
          state.isSelected || state.isFocused
            ? isDark
              ? "#353535 !important"
              : "rgba(0, 0, 0, 0.05) !important"
            : "transparent",

        color: isDark ? "#fff" : "#000",
        padding: "0.75rem",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        fontWeight: state.isSelected || state.isFocused ? 500 : 400,
        borderBottom: isDark ? "1px solid #2b2b2b" : "1px solid #ededed",
      }),

      inputContainer: (base: any) => ({
        ...base,
        display: searchable ? "flex" : "none",
        alignItems: "center",
      }),
    };
  }, [resolvedTheme, searchable]);

  const DropdownIndicator = (props: any) => {
    return loading ? (
      <Loader />
    ) : (
      <components.DropdownIndicator {...props}>
        <ArrowDownIcon className="text-grey dark:text-foreground" />
      </components.DropdownIndicator>
    );
  };

  const SingleValue = ({ data }: any) => (
    <div className="flex items-center gap-2 text-xs font-semibold">
      {data.icon && <span>{data.icon}</span>}
      <span>{data.label}</span>
    </div>
  );

  const customComponents = {
    DropdownIndicator,
    IndicatorSeparator: () => null,
    ClearIndicator: () => null,
    SingleValue,
  };

  return (
    <div
      className={cn("flex flex-col gap-2", fullWidth && "w-full", className)}
    >
      {label && (
        <label
          className={cn(
            "font-medium text-base",
            error && "text-red2",
            success && ""
          )}
        >
          {label}
        </label>
      )}
      <div
        className={cn(
          "relative flex items-center gap-2 rounded",
          !borderLess &&
            "border border-solid border-borderColor dark:border-border-dark-300",
          "focus-within:border-lightBlue focus-within:shadow-input-focus dark:focus-within:border-lightBlue dark:focus-within:shadow-input-focus",
          disabled && "bg-[#FAFAFA] dark:bg-dark-200 cursor-not-allowed"
        )}
      >
        {startAdornment && (
          <span className="text-textLightGrey text-xs font-medium flex items-center gap-3 whitespace-nowrap pl-3">
            {startAdornment}
            {nextToStartAdronment && <Lines className="min-w-2.5 h-4" />}
          </span>
        )}

        <div className="flex-1">
          <Select
            isDisabled={disabled}
            isSearchable={searchable}
            isClearable
            backspaceRemovesValue
            value={selectedOption}
            onChange={(option) => {
              if (!option) {
                return onChange({ value: undefined });
              }
              onChange({ value: option.value, option });
            }}
            options={options}
            classNamePrefix="react-select"
            styles={styles}
            components={customComponents}
            {...rest}
          />
        </div>

        {endAdornment && (
          <span className="absolute right-3">{endAdornment}</span>
        )}
      </div>

      {(allocateSpaceForDescription || description) && (
        <p
          className={cn(
            "text-sm font-normal text-others-o6",
            error && "text-red2",
            success && "",
            description ? "visible" : "invisible"
          )}
        >
          {description || "allocateSpaceForDescription"}
        </p>
      )}
    </div>
  );
};

export default Dropdown;
