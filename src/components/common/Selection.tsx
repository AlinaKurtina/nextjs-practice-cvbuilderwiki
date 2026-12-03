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
  selectionItems?: string[];
  className?: string;
  props?: React.ComponentProps<"select">;
  isDisabled?: boolean;
}

function MySelection({ placeholder, className, isDisabled, ...props }: Props) {
  return (
    <Select disabled={isDisabled}>
      <SelectTrigger
        className={cn("rounded-none border-(--main-gray)", className)}
        {...props}
      >
        <SelectValue placeholder={placeholder} className="text-black" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem></SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export default MySelection;
