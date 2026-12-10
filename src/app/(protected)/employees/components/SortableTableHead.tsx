import { ArrowUp } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import { TableHead } from "@/components/ui/table";
import { parseColumn } from "@/lib/utils";

interface Props {
  sortValue: string;
  orderValue: "asc" | "desc";
  setSortBy: Dispatch<SetStateAction<string>>;
  setSortOrder: Dispatch<SetStateAction<"asc" | "desc">>;
  isVisible: boolean;
}

function SortableTableHead({
  sortValue,
  orderValue,
  setSortBy,
  setSortOrder,
  isVisible,
}: Props) {
  function handleSort() {
    setSortBy(sortValue);
    orderValue === "asc" ? setSortOrder("desc") : setSortOrder("asc");
  }

  return (
    <TableHead onClick={handleSort} className="cursor-pointer">
      <div className="flex items-center gap-2">
        {sortValue.includes("_name") ? parseColumn(sortValue) : sortValue}
        <ArrowUp
          className={`size-3 data-[sort=desc]:rotate-180 ${isVisible ? "" : "opacity-0"}`}
          data-sort={orderValue}
        />
      </div>
    </TableHead>
  );
}

export default SortableTableHead;
