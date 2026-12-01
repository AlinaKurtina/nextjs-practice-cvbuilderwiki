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
}

function MySelection({ placeholder }: Props) {
  return (
    <Select>
      <SelectTrigger className="rounded-none border-(--main-gray)">
        <SelectValue placeholder={placeholder} className='text-black' />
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
