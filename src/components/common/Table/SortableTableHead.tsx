"use client";

import { ArrowUp } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { TableHead } from "@/components/ui/table";
import { parseColumn } from "@/lib/utils";

interface Props {
  sortValue: string;
  orderValue: "asc" | "desc";
  isVisible: boolean;
}

function SortableTableHead({ sortValue, orderValue, isVisible }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function handleSort() {
    const sortOrder = orderValue === "asc" ? "desc" : "asc";
    const params = new URLSearchParams(searchParams.toString());
    params.set("sortBy", sortValue);
    params.set("sortOrder", sortOrder);
    router.replace(`${pathname}?${params.toString()}`);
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
