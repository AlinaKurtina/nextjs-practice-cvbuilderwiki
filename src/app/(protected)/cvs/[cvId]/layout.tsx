import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import MyTabs from "../../employees/[employeeId]/components/Tabs";

const CV_TABS = [
  { title: "details" },
  { title: "skills" },
  { title: "projects" },
  { title: "preview" },
];

function CvDetailsLayout({ children }: PropsWithChildren) {
  return (
    <FlexWrapper className="flex-col gap-5">
      <MyTabs tabs={CV_TABS} />
      {children}
    </FlexWrapper>
  );
}

export default CvDetailsLayout;
