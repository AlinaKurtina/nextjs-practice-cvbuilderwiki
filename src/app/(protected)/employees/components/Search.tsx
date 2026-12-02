import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export interface SearchProps {
  placeholder?: string;
  onSearch?: (e: React.ChangeEvent<HTMLInputElement, Element>) => void;
}

function SearchBar({ placeholder, onSearch }: SearchProps) {
  return (
    <div className="flex items-center">
      <Search className="absolute size-4 ml-2.5" />
      <Input
        className="rounded-full relative pl-8 text-sm font-secondary w-60 shadow-none border-(--main-gray-dark)/30 border-2 py-5"
        placeholder={placeholder}
        onChange={onSearch}
      />
    </div>
  );
}

export default SearchBar;
