import CvTableRow from "@/app/(protected)/cvs/components/CvTableRow";
import {
  MyTable,
  MyTableHeader,
} from "@/app/(protected)/employees/components/Table";
import FlexWrapper from "@/components/common/FlexWrapper";
import { TableBody, TableHead } from "@/components/ui/table";
import type { SkillData } from "@/types";
import CvHeader from "../CvHeader";
import CvSkillsTableRow from "../CvSkillsTable/CvSkillsTableRow";

interface Props {
  skills: SkillData[];
}

function CvSkillsTable({ skills }: Props) {
  return (
    <FlexWrapper className="flex-col w-full gap-5">
      <CvHeader title="Professional skills" />
      <MyTable>
        <MyTableHeader>
          <TableHead>SKILLS</TableHead>
          <TableHead></TableHead>
          <TableHead>EXPERIENCE IN YEARS</TableHead>
          <TableHead>LAST USED</TableHead>
        </MyTableHeader>
        <TableBody>
          {skills?.map((skill) => (
            <CvSkillsTableRow />
          ))}
        </TableBody>
      </MyTable>
    </FlexWrapper>
  );
}

export default CvSkillsTable;
