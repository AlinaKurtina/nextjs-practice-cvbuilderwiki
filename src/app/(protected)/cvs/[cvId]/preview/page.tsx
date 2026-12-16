import FlexWrapper from "@/components/common/FlexWrapper";
import CvPersonalData from "./components/CvSections/CvPersonalDataSection";
import CvProjectsData from "./components/CvSections/CvProjectsData";
import CvSkillsTable from "./components/CvSections/CvSkillsTable";

function CvPreviewPage() {
  return (
    <FlexWrapper className="flex-col p-5 px-15 gap-10 items-center w-full max-w-280 overflow-y-scroll scrollbar-thin justify-center max-h-[100vh]">
      <CvPersonalData />
      <CvProjectsData />
      <CvSkillsTable />
    </FlexWrapper>
  );
}

export default CvPreviewPage;
