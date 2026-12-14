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
  name?: string;
  onValueChange?:
    | ((
        value: string | null | number,
        eventDetails: SelectRootChangeEventDetails,
      ) => void)
    | ((value: string) => void);
  value?: string | null | number;
}

function MySelection({
  placeholder,
  label,
  className,
  isDisabled,
  name,
  selectionItems,
  onValueChange,
  value,
  ...props
}: Props) {
  return (
    <div className={cn("group relative w-full", className)}>
      {(label || placeholder) && (
        <span
          className={cn(
            "block text-xs text-[#666666] mb-1 transition-opacity duration-150",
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
          className={cn(
            "w-full h-12! px-3 rounded-none bg-transparent text-sm text-[#1F1F1F]",
            "border border-[#BDBDBD] shadow-none outline-none ring-0",
            "hover:border-[#4F4F4F] data-popup-open:border-[#4F4F4F]",
            "data-placeholder:text-[#BDBDBD]",
            "[&>svg]:text-[#4F4F4F] [&>svg]:transition-transform [&>svg]:duration-200 data-popup-open:[&>svg]:rotate-180",
            className,
          )}
          {...props}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          sideOffset={0}
          className={cn(
            "w-(--anchor-width) rounded-none p-0 bg-[#F5F5F5]",
            "border border-t-0 border-[#4F4F4F] shadow-none",
          )}
        >
          <SelectGroup className="p-0">
            {selectionItems?.map((item) => (
              <SelectItem
                key={item}
                value={item}
                className={cn(
                  "rounded-none px-3 py-3 text-sm text-[#1F1F1F] cursor-pointer outline-none",
                  "data-highlighted:bg-[#BDBDBD] data-highlighted:text-[#1F1F1F]",
                  "data-selected:bg-[#595959] data-selected:text-white",
                  "data-selected:data-highlighted:bg-[#4F4F4F] data-selected:data-highlighted:text-white",
                )}
              >
                {item}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

export default MySelection;
