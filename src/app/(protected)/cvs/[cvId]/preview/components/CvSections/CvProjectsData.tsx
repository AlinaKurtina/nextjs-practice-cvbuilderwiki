import FlexWrapper from "@/components/common/FlexWrapper";
import CvHeader from "../CvHeader";
import CvMetadata from "../CvMetadata";
import CvMetadataWrapper from "../CvMetadataWrapper";
import CvSubheader from "../CvSubheader";

interface Props {
  projectName: string;
  projectDescription: string;
  projectRoles: string[];
  projectPeriod: string;
  projectResponsibilities: string[];
  projectEnvironment: string[];
}

function CvProjectsData({
  projectName,
  projectDescription,
  projectRoles,
  projectPeriod,
  projectResponsibilities,
  projectEnvironment,
}: Props) {
  return (
    <FlexWrapper className="flex-col w-full gap-5">
      <CvHeader title="Projects" />
      <FlexWrapper className="w-full gap-10">
        <CvMetadataWrapper className="red-border gap-0 pr-10 w-50">
          <span className="text-(--main-red)">
            <CvSubheader title={projectName ?? "No project name."} />
          </span>
          <CvMetadata
            title=""
            data={projectDescription ?? "No project description."}
          />
        </CvMetadataWrapper>
        <CvMetadataWrapper>
          <CvMetadata
            title="Project roles"
            data={projectRoles ?? "No project roles."}
          />
          <CvMetadata
            title="Period"
            data={projectPeriod ?? "No project period."}
          />
          <CvMetadataWrapper>
            <ul>
              <strong>Responsibilities</strong>
              {projectResponsibilities?.map((resp) => (
                <li key={resp}>{resp}</li>
              ))}
            </ul>
          </CvMetadataWrapper>
          <CvMetadata
            title="Environment"
            data={projectEnvironment ?? "No project environment."}
          />
        </CvMetadataWrapper>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default CvProjectsData;
