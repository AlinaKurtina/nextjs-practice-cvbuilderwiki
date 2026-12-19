import type { SelectRootChangeEventDetails } from "@base-ui/react";
import { cn } from "cn";
import type { PropsWithPlaceholder } from "@/types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface Props extends PropsWithPlaceholder {
  selectionItems: string[] | number[];
  label?: string;
  className?: string;
  props?: React.ComponentProps<"select">;
  isDisabled?: boolean;
  error?: string;
  isInvalid?: boolean;
  name?: string;
  onValueChange?(
    value: string | number | null,
    eventDetails: SelectRootChangeEventDetails,
  ): void;
  value?: string | null | number;
}

function MySelection({
  placeholder,
  label,
  className,
  isDisabled,
  error,
  isInvalid,
  name,
  selectionItems,
  onValueChange,
  value,
  ...props
}: Props) {
  const hasError = Boolean(error) || isInvalid;

  return (
    <div className={cn("group relative w-full", className)}>
      {(label || placeholder) && (
        <span
          className={cn(
            "block text-xs mb-1 transition-opacity duration-150",
            hasError ? "text-(--input-error)" : "text-(--input-label)",
            value
              ? "opacity-100"
              : "opacity-0 group-has-data-popup-open:opacity-100",
          )}
        >
          {label ?? placeholder}
        </span>
      )}

      <Select
        disabled={isDisabled}
        onValueChange={onValueChange}
        value={value}
        name={name}
      >
        <SelectTrigger
          aria-invalid={hasError}
          className={cn(
            "w-full h-12! px-3 rounded-none bg-transparent text-sm text-(--input-text)",
            "border border-(--input-border) shadow-none outline-none ring-0",
            "hover:border-(--input-border-hover) data-popup-open:border-(--input-border-hover)",
            "data-placeholder:text-(--input-border)",
            "[&>svg]:text-(--input-border-hover) [&>svg]:transition-transform [&>svg]:duration-200 data-popup-open:[&>svg]:rotate-180",
            "disabled:bg-(--input-border) disabled:border-(--input-border) disabled:text-(--input-disabled-text) disabled:opacity-100 disabled:cursor-not-allowed disabled:data-placeholder:text-(--input-disabled-text)",
            hasError && [
              "border-(--input-error) hover:border-(--input-error) data-popup-open:border-(--input-error)",
              "[&>svg]:text-(--input-error)",
            ],
            className,
          )}
          {...props}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent
          sideOffset={0}
          className={cn(
            "w-(--anchor-width) rounded-none p-0 bg-(--select-menu-bg)",
            "border border-t-0 shadow-none",
            hasError
              ? "border-(--input-error)"
              : "border-(--input-border-hover)",
          )}
        >
          <SelectGroup className="p-0">
            {selectionItems?.map((item) => (
              <SelectItem
                key={item}
                value={item}
                className={cn(
                  "rounded-none px-3 py-3 text-sm text-(--input-text) cursor-pointer outline-none",
                  "data-highlighted:bg-(--input-border) data-highlighted:text-(--input-text)",
                  "data-selected:bg-(--select-option-active) data-selected:text-white",
                  "data-selected:data-highlighted:bg-(--input-border-hover) data-selected:data-highlighted:text-white",
                )}
              >
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {error && (
        <span className="block text-xs text-(--input-error) mt-1">{error}</span>
      )}
    </div>
  );
}

export default MySelection;
