import { TableCell, TableRow } from "@/components/ui/table";

interface Props {
  skillCategory: string;
  skillsByCategory: string;
  skillExperience: string | number;
  skillLastUsed: string;
}

function CvSkillsTableRow({
  skillCategory,
  skillsByCategory,
  skillExperience,
  skillLastUsed
}: Props) {
  return (
    <TableRow>
      <TableCell className="text-(--main-red)">{skillCategory}</TableCell>
      <TableCell className="font-bold">{skillsByCategory}</TableCell>
      <TableCell>{skillExperience}</TableCell>
      <TableCell>{skillLastUsed}</TableCell>
    </TableRow>
  );
}

export default CvSkillsTableRow;
