import FlexWrapper from "@/components/common/FlexWrapper";
import { parseStringArr } from "../utils";
import CvHeader from "./CvHeader";
import CvMetadata from "./CvMetadata";
import CvMetadataWrapper from "./CvMetadataWrapper";
import CvSubheader from "./CvSubheader";

interface Props {
  projectName: string;
  projectDescription: string;
  projectRoles: string[] | undefined;
  projectPeriod: string;
  projectResponsibilities: string[] | undefined;
  projectEnvironment: string | string[] | undefined;
}

function CvProjectsDataTemplate({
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
        <CvMetadataWrapper className="red-border gap-0 pr-10 w-70 shrink-0">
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
            data={
              parseStringArr(projectRoles as string[]) ?? "No project roles."
            }
          />
          <CvMetadata
            title="Period"
            data={projectPeriod ?? "No project period."}
          />
          <CvMetadataWrapper className="gap-2">
            <strong>Responsibilities</strong>
            <ul className="list-disc">
              {projectResponsibilities?.length
                ? projectResponsibilities?.map((resp) => (
                    <li className="ml-5" key={resp}>
                      {resp}
                    </li>
                  ))
                : "No responsibilities assigned."}
            </ul>
          </CvMetadataWrapper>
          <CvMetadata
            title="Environment"
            data={
              parseStringArr(projectEnvironment as string[]) ??
              "No project environment."
            }
          />
        </CvMetadataWrapper>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default CvProjectsDataTemplate;
