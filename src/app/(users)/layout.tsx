import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import NavBar from "./components/NavBar/NavBar";

function MainLayout({ children }: PropsWithChildren) {
  return (
    <FlexWrapper>
      <NavBar />
      {children}
    </FlexWrapper>
  );
}

export default MainLayout;
