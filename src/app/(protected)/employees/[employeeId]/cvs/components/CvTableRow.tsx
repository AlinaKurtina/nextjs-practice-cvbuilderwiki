import { TableCell, TableRow } from "@/components/ui/table";
import type { CvData } from "@/types";
import { EllipsisVertical } from "lucide-react";
import CvOptionsDropdown from "./CvOptionsDropdown";

function CvTableRow({
  name,
  education,
  employee,
  description,
}: Partial<CvData>) {
  return (
    <>
      <TableRow className="border-(--main-gray) border-t border-b-0">
        <TableCell className="py-4">{name}</TableCell>
        <TableCell>{education}</TableCell>
        <TableCell>{employee}</TableCell>
        <TableCell>
          <CvOptionsDropdown  />
        </TableCell>
      </TableRow>
      <TableRow className="border-none text-(--main-gray-dark)">
        <TableCell colSpan={3} className="py-10">
          {description}
        </TableCell>
      </TableRow>
    </>
  );
}

export default CvTableRow;
