import FlexWrapper from "@/components/common/FlexWrapper";
import CvExportButton from "../CvExportButton";
import CvHeader from "../CvHeader";
import CvMetadata from "../CvMetadata";
import CvMetadataWrapper from "../CvMetadataWrapper";
import CvSubheader from "../CvSubheader";

interface Props {
  employeeName: string;
  employeePosition: string;
  educationData: string;
  languagesData: string[];
  domainsData: string[];
  cvTitle: string;
  cvDescription: string;
  cvSkills: { category: string; skills: string[] }[];
}

function CvPersonalData({
  employeeName,
  employeePosition,
  educationData,
  languagesData,
  domainsData,
  cvTitle,
  cvDescription,
  cvSkills,
}: Props) {
  return (
    <FlexWrapper className="flex-col w-full gap-5">
      <FlexWrapper className="w-full justify-between">
        <FlexWrapper className="flex-col">
          <CvHeader title={employeeName ?? "No name yet"} />
          <CvSubheader title={employeePosition ?? "No position yet"} />
        </FlexWrapper>
        <CvExportButton />
      </FlexWrapper>
      <FlexWrapper className="w-full gap-10">
        <CvMetadataWrapper className="flex-col red-border pr-10 w-50">
          <CvMetadata
            title="Education"
            data={educationData ?? "No education yet"}
          />
          <CvMetadata
            title="Language proficiency"
            data={languagesData ?? "No languages yet"}
          />
          <CvMetadata title="Domains" data={domainsData ?? "No domain yet"} />
        </CvMetadataWrapper>
        <CvMetadataWrapper className="flex-col">
          <CvMetadata
            title={cvTitle ?? "No title yet"}
            data={cvDescription ?? "No description yet"}
          />
          {cvSkills?.map((skill) => (
            <CvMetadata
              key={skill.category ?? "key"}
              title={skill.category ?? "No category yet"}
              data={skill.skills ?? "No skills yet"}
            />
          ))}
        </CvMetadataWrapper>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default CvPersonalData;
