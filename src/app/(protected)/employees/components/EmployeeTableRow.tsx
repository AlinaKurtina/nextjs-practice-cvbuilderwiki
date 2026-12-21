import { ChevronRight } from "lucide-react";
import Link from "next/link";
import AvatarWithFallback from "@/components/common/AvatarWithFallback";
import { TableCell, TableRow } from "@/components/ui/table";
import type { EmployeeDataProps } from "@/types";

function EmployeeTableRow({
  firstName,
  lastName,
  email,
  department,
  position,
  avatar,
  id,
}: EmployeeDataProps) {
  return (
    <TableRow className="cursor-pointer relative border-(--main-gray)">
      <TableCell className="text-foreground">
        <AvatarWithFallback avatar={avatar} firstName={firstName} />
      </TableCell>
      <TableCell>{firstName}</TableCell>
      <TableCell>{lastName}</TableCell>
      <TableCell>{email}</TableCell>
      <TableCell>{department ?? ""}</TableCell>
      <TableCell>{position ?? ""}</TableCell>
      <TableCell>
        <Link href={`/employees/${id}/profile`}>
          <ChevronRight className="text-(--main-gray-dark) size-4" />
        </Link>
      </TableCell>
    </TableRow>
  );
}

export default EmployeeTableRow;
