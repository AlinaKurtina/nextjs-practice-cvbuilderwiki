import { ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TableCell, TableRow } from "@/components/ui/table";
import type { EmployeeDataProps } from "@/types";

function EmployeeTableRow({
  firstName,
  lastName,
  email,
  department,
  position,
  avatar,
}: EmployeeDataProps) {
  return (
    <TableRow className="cursor-pointer relative border-(--main-gray)">
      <TableCell className="text-foreground">
        <Avatar>
          {avatar ? (
            <AvatarImage src={avatar} />
          ) : (
            <AvatarFallback>{firstName?.split("")[0]}</AvatarFallback>
          )}
        </Avatar>
      </TableCell>
      <TableCell>{firstName}</TableCell>
      <TableCell>{lastName}</TableCell>
      <TableCell>{email}</TableCell>
      <TableCell>{department ?? ""}</TableCell>
      <TableCell>{position ?? ""}</TableCell>
      <TableCell>
        <ChevronRight className="text-(--main-gray-dark) size-4" />
      </TableCell>
    </TableRow>
  );
}

export default EmployeeTableRow;
