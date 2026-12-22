import { type PropsWithChildren, Suspense } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import MyTabs from "../../../../components/common/Tabs";

const PROFILE_TABS = [
  { title: "profile" },
  { title: "skills" },
  { title: "languages" },
  { title: "cvs", currentUser: true },
];

function EmployeeProfileLayout({ children }: PropsWithChildren) {
  return (
    <FlexWrapper className="flex-col">
      <MyTabs tabs={PROFILE_TABS} />
      <Suspense>{children}</Suspense>
    </FlexWrapper>
  );
}

export default EmployeeProfileLayout;
