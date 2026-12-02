import type { ErrorLike } from "@apollo/client";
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
import MyPagination from "./Pagination";
import Loader from "@/components/common/Loader";

interface Props {
  data: UsersQueryData | undefined;
  loading: boolean;
  error: ErrorLike | undefined;
}

function EmployeeTable({ data, loading, error }: Props) {
  if (loading) return <Loader />;
  if (error) return <div>Error</div>;

  return (
    <FlexWrapper className="flex-col w-full max-h-[83dvh]">
      <Table className="text-black text-[13px]">
        <TableHeader className="sticky top-0 bg-muted z-2 font-extrabold">
          <TableRow className=" border-(--main-gray)">
            <TableHead></TableHead>
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Position</TableHead>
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
      <MyPagination />
    </FlexWrapper>
  );
}

export default EmployeeTable;
