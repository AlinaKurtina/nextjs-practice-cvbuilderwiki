import type { ErrorLike } from "@apollo/client";
import type { Dispatch, SetStateAction } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { EmployeeData } from "@/types";
import type { UsersQueryData } from "../page";
import EmployeeTableRow from "./EmployeeTableRow";
import MyPagination, { type PaginationProps } from "./Pagination";
import SortableTableHead from "./SortableTableHead";

// import Loader from "@/components/common/Loader";

interface Props extends PaginationProps {
  data: UsersQueryData | undefined;
  loading: boolean;
  error: ErrorLike | undefined;
  orderValue: "asc" | "desc";
  setSortBy: Dispatch<SetStateAction<string>>;
  setSortOrder: Dispatch<SetStateAction<"asc" | "desc">>;
  cols: string[];
  sortBy: string;
}

function EmployeeTable({
  data,
  // loading,
  error,
  orderValue,
  setSortBy,
  setSortOrder,
  cols,
  sortBy,
  setCurrentPage,
  pages,
  currentPage
}: Props) {
  if (error) return <div>Error</div>;

  // if (loading) return <Loader />

  return (
    <FlexWrapper className="flex-col max-h-[83dvh]">
      <Table className="text-black text-[13px]">
        <TableHeader className="sticky top-0 bg-muted z-2 font-extrabold">
          <TableRow className=" border-(--main-gray)">
            <TableHead></TableHead>
            {cols.map((col) => (
              <SortableTableHead
                key={col}
                sortValue={col}
                orderValue={orderValue}
                setSortBy={setSortBy}
                setSortOrder={setSortOrder}
                isVisible={sortBy === col}
              />
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.users.items.length !== 0 ? (
            data?.users.items.map((emp: EmployeeData) => (
              <EmployeeTableRow
                key={emp.profile.id}
                firstName={emp.profile.first_name}
                lastName={emp.profile.last_name}
                email={emp.email}
                department={emp.department?.name}
                position={emp.position?.name}
                avatar={emp.profile.avatar}
                id={emp.profile.id}
              />
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={6} className="p-0">
                <div className="flex h-[25dvh] w-full items-center justify-center">
                  No results
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <MyPagination currentPage={currentPage} setCurrentPage={setCurrentPage} pages={pages} />
    </FlexWrapper>
  );
}

export default EmployeeTable;
