import { useFragment } from "@apollo/client/react";
import { TableCell, TableRow } from "@/components/ui/table";
import { CV_PROJECTS_FIELDS } from "@/gql/fragments/cvFragments";
import type { idType } from "@/types";
import { calculateExperience, calculateLastUsed } from "../../utils";

interface Props {
  skillCategory: string;
  skillsByCategory: string[];
  cvId: idType;
}

function CvSkillsTableRow({ skillCategory, skillsByCategory, cvId }: Props) {
  const { data: cvProjects, complete: cvProjectsComplete } = useFragment({
    fragment: CV_PROJECTS_FIELDS,
    fragmentName: "CvProjectsFields",
    from: { __typename: "Cv", id: cvId },
  });

  if (!cvProjects || !cvProjectsComplete) return null;

  return (
    <TableRow>
      <TableCell className="text-(--main-red)">{skillCategory}</TableCell>
      <TableCell className="font-bold">
        <ul className="flex flex-col gap-1">
          {skillsByCategory.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </TableCell>
      <TableCell>
        <ul className="flex flex-col gap-1">
          {skillsByCategory.map((skill) => (
            <li key={skill}>
              {calculateExperience(skill, cvProjects?.projects ?? [])}
            </li>
          ))}
        </ul>
      </TableCell>
      <TableCell>
        <ul className="flex flex-col gap-1">
          {skillsByCategory.map((skill) => (
            <li key={skill}>
              {calculateLastUsed(skill, cvProjects?.projects ?? [])}
            </li>
          ))}
        </ul>
      </TableCell>
    </TableRow>
  );
}

export default CvSkillsTableRow;
