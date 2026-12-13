import { TableCell, TableRow } from "@/components/ui/table";
import type { ProjectData } from "@/types";
import ResponsibilitySpan from "./ResponsibilitySpan";

function CvProjectTableRow({
  id,
  name,
  domain,
  startDate,
  endDate,
  description,
  responsibilities,
}: ProjectData) {
  return (
    <>
      <TableRow className="border-(--main-gray) border-t border-b-0">
        <TableCell className="py-4">{name}</TableCell>
        <TableCell>{domain}</TableCell>
        <TableCell>{startDate}</TableCell>
        <TableCell>{endDate}</TableCell>
        <TableCell>:</TableCell>
      </TableRow>
      <TableRow className="border-none text-(--main-gray-dark)">
        <TableCell
          colSpan={5}
          className="whitespace-normal break-words pt-0 pb-4"
        >
          <p className="leading-relaxed">{description}</p>

          {responsibilities && responsibilities.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {responsibilities.map((res) => (
                <ResponsibilitySpan key={res} responsibility={res} />
              ))}
            </div>
          )}
        </TableCell>
      </TableRow>
    </>
  );
}

export default CvProjectTableRow;
