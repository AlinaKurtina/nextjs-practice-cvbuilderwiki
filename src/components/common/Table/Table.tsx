import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Table, TableHeader, TableRow } from "@/components/ui/table";

function MyTableHeader({ children }: PropsWithChildren) {
  return (
    <TableHeader className="sticky top-0 bg-muted z-2 font-extrabold">
      <TableRow className=" border-(--main-gray)">{children}</TableRow>
    </TableHeader>
  );
}

function MyTable({ children }: PropsWithChildren) {
  return (
    <FlexWrapper className="flex-col max-h-[83dvh]">
      <Table className="text-black text-[13px]">
        {children}
      </Table>
    </FlexWrapper>
  );
}

export { MyTable, MyTableHeader };
