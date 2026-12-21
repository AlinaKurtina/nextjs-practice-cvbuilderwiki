"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import useDelaySearch from "@/hooks/helpers/useDelaySearch";
import type { PropsWithPlaceholder } from "@/types";

export interface SearchProps extends PropsWithPlaceholder {
  searchValue: string;
}

function SearchBar({ placeholder, searchValue }: SearchProps) {
  const [visibleInput, setVisibleInput] = useState(searchValue);
  const { handleSearch } = useDelaySearch();

  return (
    <div className="flex items-center">
      <Search className="absolute size-4 ml-2.5" />
      <Input
        className="rounded-full relative pl-8 text-sm font-secondary w-60 shadow-none border-(--main-gray-dark)/30 border-2 py-5"
        placeholder={placeholder}
        onChange={(e) => {
          setVisibleInput(e.currentTarget.value);
          handleSearch(e);
        }}
        value={visibleInput}
      />
    </div>
  );
}

export default SearchBar;
