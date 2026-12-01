import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import NavBar from "./components/NavBar/NavBar";

function MainLayout({ children }: PropsWithChildren) {
  return (
    <FlexWrapper className="justify-between w-screen">
      <NavBar />
      <FlexWrapper className="w-full flex-col gap-5 mt-6.5 ml-2.5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="text-black hover:text-(--main-red)">Employees</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {children}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default MainLayout;
