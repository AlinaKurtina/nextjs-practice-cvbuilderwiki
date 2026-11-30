import FlexWrapper from "@/components/common/FlexWrapper";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import EmployeeTableRow from "./EmployeeTableRow";


function EmployeeTable() {

  return (
    <FlexWrapper className="flex-col w-full">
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
          <EmployeeTableRow />
          <EmployeeTableRow />
          <EmployeeTableRow />
          <EmployeeTableRow />
        </TableBody>
      </Table>
    </FlexWrapper>
  );
}

export default EmployeeTable;
