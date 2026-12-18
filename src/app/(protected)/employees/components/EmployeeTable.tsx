import type { ErrorLike } from "@apollo/client";
import type { Dispatch, SetStateAction } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import { TableBody, TableHead } from "@/components/ui/table";
import type { EmployeeData } from "@/types";
import type { PaginationProps } from "../../../../components/common/Pagination/Pagination";
import MyPagination from "../../../../components/common/Pagination/Pagination";
import type { UsersQueryData } from "../page";
import EmployeeTableRow from "./EmployeeTableRow";
import EmptyTable from "./EmptyTable";
import SortableTableHead from "./SortableTableHead";
import { MyTable, MyTableHeader } from "./Table";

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
  currentPage,
}: Props) {
  // if (loading) return <Loader />

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <MyTable>
        <MyTableHeader>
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
        </MyTableHeader>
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
            <EmptyTable />
          )}
        </TableBody>
      </MyTable>
      <MyPagination
        pages={pages}
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
      />
    </>
  );
}

export default EmployeeTable;
