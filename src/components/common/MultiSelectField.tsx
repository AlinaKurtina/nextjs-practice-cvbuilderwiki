import { cn } from "cn";
import { Check, ChevronDown, X } from "lucide-react";
import { useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import type { PropsWithPlaceholder } from "@/types";

interface Props extends PropsWithPlaceholder {
  name: string;
  items: string[];
  defaultValue?: string[];
  isDisabled?: boolean;
  error?: string;
}

export default function MultiSelectField({
  name,
  items,
  placeholder = "Position",
  defaultValue = [],
  isDisabled = false,
  error,
}: Props) {
  const [selected, setSelected] = useState<string[]>(defaultValue);
  const [open, setOpen] = useState(false);

  const showLabel = selected.length > 0 || open || isDisabled;

  return (
    <FlexWrapper className="group flex-col items-start relative w-full max-w-140">
      <label
        htmlFor={name}
        className={cn(
          "block text-xs mb-1 transition-opacity duration-150",
          error ? "text-(--input-error)" : "text-(--input-label)",
          showLabel
            ? "opacity-100"
            : "opacity-0 group-focus-within:opacity-100",
        )}
      >
        {placeholder}
      </label>

      <Combobox
        multiple
        items={items}
        value={selected}
        onValueChange={setSelected}
        open={open}
        onOpenChange={setOpen}
        disabled={isDisabled}
      >
        <ComboboxChips
          aria-invalid={Boolean(error)}
          className={cn(
            "flex items-center justify-between w-full min-h-11 px-3 py-1.5 rounded-none bg-transparent shadow-none",
            "border border-(--input-border) transition-colors focus-within:ring-0",
            "hover:border-(--input-border-hover) focus-within:border-(--input-border-hover)",
            isDisabled &&
              "bg-(--input-border) border-(--input-border) text-(--input-disabled-text) cursor-not-allowed",
            error &&
              "border-(--input-error) hover:border-(--input-error) focus-within:border-(--input-error)",
          )}
        >
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            <ComboboxValue>
              {(values: string[]) => (
                <>
                  {values.map((item) => (
                    <ComboboxChip
                      key={item}
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs border transition-colors",
                        isDisabled
                          ? "border-(--input-disabled-text) text-(--input-disabled-text) bg-transparent"
                          : "border-(--input-border-hover) text-(--input-text) bg-white",
                      )}
                    >
                      <span>{item}</span>
                      {!isDisabled && (
                        <X className="size-3.5 text-(--main-gray-dark) hover:text-(--input-text) cursor-pointer" />
                      )}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    id={name}
                    placeholder={values.length === 0 ? placeholder : ""}
                    disabled={isDisabled}
                    className="flex-1 min-w-16 bg-transparent text-sm text-(--input-text) placeholder:text-(--input-border) outline-none disabled:cursor-not-allowed"
                  />
                </>
              )}
            </ComboboxValue>
          </div>

          <ComboboxTrigger
            disabled={isDisabled}
            className="ml-2 shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronDown
              className={cn(
                "size-4 transition-transform duration-150",
                open && "rotate-180",
                error
                  ? "text-(--input-error)"
                  : isDisabled
                    ? "text-(--input-disabled-text)"
                    : "text-(--main-gray-dark)",
              )}
            />
          </ComboboxTrigger>
        </ComboboxChips>

        <ComboboxContent
          sideOffset={0}
          className="w-(--anchor-width) p-0 rounded-none bg-(--select-menu-bg) border border-t-0 border-(--input-border-hover) shadow-none"
        >
          <ComboboxEmpty className="py-3 px-3 text-xs text-(--main-gray-dark)">
            No options found.
          </ComboboxEmpty>
          <ComboboxList className="max-h-60 overflow-y-auto p-0">
            {(item: string) => (
              <ComboboxItem
                key={item}
                value={item}
                className={cn(
                  "group/item flex items-center gap-3 px-3 py-2.5 rounded-none text-sm cursor-pointer select-none",
                  "text-(--input-text) data-highlighted:bg-(--main-gray)/50",
                  "data-selected:bg-(--select-option-active) data-selected:text-white",
                )}
              >
                <span
                  className={cn(
                    "grid place-items-center size-4 rounded-xs border transition-colors shrink-0",
                    "border-(--main-gray-dark) bg-transparent",
                    "group-data-selected/item:border-white",
                  )}
                >
                  <Check className="size-3 text-white opacity-0 group-data-selected/item:opacity-100" />
                </span>
                <span>{item}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>

      {error && (
        <span className="mt-1 text-xs text-(--input-error)">{error}</span>
      )}
      {selected.map((val) => (
        <input
          key={val}
          type="hidden"
          name={name}
          value={val}
          disabled={isDisabled}
        />
      ))}
    </FlexWrapper>
  );
}
