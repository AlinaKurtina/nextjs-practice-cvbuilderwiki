import { useFragment } from "@apollo/client/react";
import {
  MyTable,
  MyTableHeader,
} from "@/app/(protected)/employees/components/Table";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { CV_SKILLS_FIELDS } from "@/gql/fragments/cvFragments";
import useCategoryData from "@/hooks/data/useCategoryData";
import { extractByKey, normalizeSkills } from "@/lib/utils";
import type { idType } from "@/types";
import CvHeader from "../CvHeader";
import CvSkillsTableRow from "../CvSkillsTable/CvSkillsTableRow";

interface Props {
  cvId: idType;
}

function CvSkillsTable({ cvId }: Props) {
  const { data: cv, complete } = useFragment({
    fragment: CV_SKILLS_FIELDS,
    fragmentName: "CvSkillsFields",
    from: { __typename: "Cv", id: cvId },
  });
  const { categoriesById, loading } = useCategoryData();

  if (!complete || !cv) return null;

  const { skillByCategoryArr, categories } = normalizeSkills(cv?.skills);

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
          {loading && (
            <TableRow>
              <TableCell>"Getting skill categories..."</TableCell>
            </TableRow>
          )}
          {categories.map((cat) => (
            <CvSkillsTableRow
              key={cat}
              skillCategory={categoriesById?.[cat]}
              skillsByCategory={
                extractByKey(skillByCategoryArr[cat], "name") as string[]
              }
              cvId={cvId}
            />
          ))}
        </TableBody>
      </MyTable>
    </FlexWrapper>
  );
}

export default CvSkillsTable;
