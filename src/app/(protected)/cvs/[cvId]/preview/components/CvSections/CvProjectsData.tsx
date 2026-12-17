import { useFragment } from "@apollo/client/react";
import { CV_PROJECTS_FIELDS } from "@/gql/fragments/cvFragments";
import type { idType, ProjectData } from "@/types";
import CvProjectsDataTemplate from "../CvProjectDataTemplate";

interface Props {
  cvId: idType;
}

function CvProjectsData({ cvId }: Props) {
  const { data: cv, complete } = useFragment({
    fragment: CV_PROJECTS_FIELDS,
    fragmentName: "CvProjectsFields",
    from: { __typename: "Cv", id: cvId },
  });

  if (!complete || !cv) return null;

  return (
    <>
      {cv?.projects.map((pj: ProjectData) => (
        <CvProjectsDataTemplate
          key={pj.id}
          projectName={pj.name}
          projectDescription={pj.description}
          projectRoles={pj.roles}
          projectEnvironment={pj.environment}
          projectPeriod={`${pj.start_date} — ${pj.end_date}`}
          projectResponsibilities={pj.responsibilities}
        />
      ))}
    </>
  );
}

export default CvProjectsData;
