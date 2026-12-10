import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Table, TableHeader, TableRow } from "@/components/ui/table";
import MyPagination, { type PaginationProps } from "./Pagination";

function MyTableHeader({ children }: PropsWithChildren) {
  return (
    <TableHeader className="sticky top-0 bg-muted z-2 font-extrabold">
      <TableRow className=" border-(--main-gray)">{children}</TableRow>
    </TableHeader>
  );
}

interface TableProps extends PaginationProps, PropsWithChildren {}

function MyTable({ children, currentPage, setCurrentPage, pages }: TableProps) {
  return (
    <FlexWrapper className="flex-col max-h-[83dvh]">
      <Table className="text-black text-[13px]">{children}</Table>
      <MyPagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pages={pages}
      />
    </FlexWrapper>
  );
}

export { MyTable, MyTableHeader };
