import { TableCell, TableRow } from "@/components/ui/table";
import type { CvData } from "@/types";
import CvOptionsDropdown from "./CvOptionsDropdown";

function CvTableRow({ name, education, employee, description, id }: CvData) {
  return (
    <>
      <TableRow className="border-(--main-gray) border-t border-b-0">
        <TableCell className="py-4">{name}</TableCell>
        <TableCell>{education}</TableCell>
        <TableCell>{employee}</TableCell>
        <TableCell>
          <CvOptionsDropdown
            name={name}
            education={education}
            description={description}
            id={id}
          />
        </TableCell>
      </TableRow>
      <TableRow className="border-none text-(--main-gray-dark)">
        <TableCell
          colSpan={3}
          className="whitespace-normal wrap-break-word pt-0 pb-4"
        >
          <p className="leading-relaxed">{description}</p>
        </TableCell>
      </TableRow>
    </>
  );
}

export default CvTableRow;
