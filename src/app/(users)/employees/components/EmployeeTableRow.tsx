import { Avatar } from "@/components/ui/avatar";
import { TableCell, TableRow } from "@/components/ui/table";


function EmployeeTableRow() {
  return (
    <TableRow className="cursor-pointer relative border-(--main-gray)">
      <TableCell className="text-foreground">
        <Avatar></Avatar>
      </TableCell>
      <TableCell>Name</TableCell>
      <TableCell>Surname</TableCell>
      <TableCell>testmail@gmail.com</TableCell>
      <TableCell>Department 1</TableCell>
      <TableCell>Employee</TableCell>
    </TableRow>
  );
}

export default EmployeeTableRow;
