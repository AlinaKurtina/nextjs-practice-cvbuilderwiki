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
  className?: string;
  props?: React.ComponentProps<"select">;
  isDisabled?: boolean;
  name?: string;
  onValueChange: (
    value: string | null,
    eventDetails: SelectRootChangeEventDetails,
  ) => void;
  value?: string | null;
}

function MySelection({
  placeholder,
  className,
  isDisabled,
  name,
  selectionItems,
  onValueChange,
  value,
  ...props
}: Props) {
  return (
    <Select
      disabled={isDisabled}
      onValueChange={onValueChange}
      value={value}
      name={name}
    >
      <SelectTrigger
        className={cn("rounded-none border-(--main-gray)", className)}
        {...props}
      >
        <SelectValue placeholder={placeholder} className="text-black" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {selectionItems?.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default MySelection;
