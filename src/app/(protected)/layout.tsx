import { type PropsWithChildren, Suspense } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import Breadcrumbs from "./components/Breadcrumbs/Breadcrumbs";
import NavBar from "./components/NavBar/NavBar";

async function MainLayout({ children }: PropsWithChildren) {

  return (
    <Suspense fallback={<Loader />}>
      <FlexWrapper className="justify-between w-screen">
        <NavBar />
        <FlexWrapper className="w-full flex-col gap-5 mt-6.5 ml-2.5">
          <Breadcrumbs />
          {children}
        </FlexWrapper>
      </FlexWrapper>
    </Suspense>
  );
}

export default MainLayout;
