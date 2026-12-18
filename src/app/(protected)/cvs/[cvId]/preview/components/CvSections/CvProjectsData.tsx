import { useFragment } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { CV_PROJECTS_FIELDS } from "@/gql/fragments/cvFragments";
import type { idType, ProjectData } from "@/types";
import CvHeader from "../CvHeader";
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
    <FlexWrapper className="flex-col w-full gap-5">
      <CvHeader title="Projects" />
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
    </FlexWrapper>
  );
}

export default CvProjectsData;
