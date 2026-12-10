import { TableCell, TableRow } from "@/components/ui/table";

function EmptyTable() {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={6} className="p-0">
        <div className="flex h-[25dvh] w-full items-center justify-center">
          No results
        </div>
      </TableCell>
    </TableRow>
  );
}

export default EmptyTable;