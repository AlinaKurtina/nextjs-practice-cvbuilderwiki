import type { ErrorLike } from "@apollo/client";
import ErrorSpan from "@/components/common/ErrorSpan";
import { TableBody, TableHead } from "@/components/ui/table";
import type { EmployeeData } from "@/types";
import type { PaginationProps } from "../../../../components/common/Pagination/Pagination";
import MyPagination from "../../../../components/common/Pagination/Pagination";
import EmptyTable from "../../../../components/common/Table/EmptyTable";
import SortableTableHead from "../../../../components/common/Table/SortableTableHead";
import {
  MyTable,
  MyTableHeader,
} from "../../../../components/common/Table/Table";
import type { UsersQueryData } from "../page";
import EmployeeTableRow from "./EmployeeTableRow";

interface Props extends PaginationProps {
  data: UsersQueryData | undefined;
  error: ErrorLike | undefined;
  orderValue: "asc" | "desc";
  sortBy: string;
}

const SORTABLE_COLUMNS = [
  "first_name",
  "last_name",
  "Email",
  "Department",
  "Position",
];

function EmployeeTable({
  data,
  error,
  orderValue,
  sortBy,
  pages,
  currentPage,
}: Props) {

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <MyTable>
        <MyTableHeader>
          <TableHead></TableHead>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead
              key={col}
              sortValue={col}
              orderValue={orderValue}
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
        currentPage={currentPage}
      />
    </>
  );
}

export default EmployeeTable;
