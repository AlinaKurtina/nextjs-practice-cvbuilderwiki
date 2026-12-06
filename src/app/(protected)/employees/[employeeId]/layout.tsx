import { Loader } from "lucide-react";
import { type PropsWithChildren, Suspense } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import MyTabs from "./components/Tabs";

function EmployeeProfileLayout({ children }: PropsWithChildren) {
  return (
    <FlexWrapper className="flex-col">
      <MyTabs />
      <Suspense fallback={<Loader />}>{children}</Suspense>
    </FlexWrapper>
  );
}

export default EmployeeProfileLayout;
