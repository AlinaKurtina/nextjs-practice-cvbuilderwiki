import { TableCell, TableRow } from "@/components/ui/table";
import type { CvData } from "@/types";

function CvTableRow({
  name,
  education,
  employee,
  description,
}: Partial<CvData>) {
  return (
    <>
      <TableRow>
        <TableCell>{name}</TableCell>
        <TableCell>{education}</TableCell>
        <TableCell>{employee}</TableCell>
      </TableRow>
      <TableRow>{description}</TableRow>
    </>
  );
}

export default CvTableRow;
