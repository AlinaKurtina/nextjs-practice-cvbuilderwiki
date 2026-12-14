import { TableCell, TableRow } from "@/components/ui/table";
import type { ProjectData } from "@/types";
import CvProjectOptionsDropdown from "./CvProjectOptionsDropdown";
import ResponsibilitySpan from "./ResponsibilitySpan";

function CvProjectTableRow({
  name,
  domain,
  start_date,
  end_date,
  description,
  responsibilities,
}: ProjectData) {
  return (
    <>
      <TableRow className="border-(--main-gray) border-t border-b-0">
        <TableCell className="py-4">{name}</TableCell>
        <TableCell>{domain}</TableCell>
        <TableCell>{start_date}</TableCell>
        <TableCell>{end_date}</TableCell>
        <TableCell>
          <CvProjectOptionsDropdown
            name={name}
          />
        </TableCell>
      </TableRow>
      <TableRow className="border-none text-(--main-gray-dark)">
        <TableCell
          colSpan={5}
          className="whitespace-normal wrap-break-word pt-0 pb-4"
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
