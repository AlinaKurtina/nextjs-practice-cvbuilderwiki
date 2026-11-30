"use client";

import { usePathname, useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROUTES } from "@/lib/routes";
import type { AuthRoute } from "@/types";

function AuthLayout({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const activeTab: AuthRoute =
    pathname === ROUTES.auth.signUp ? "signUp" : "signIn";

  function handleTabClick(path: AuthRoute) {
    return router.push(ROUTES.auth[path]);
  }

  return (
    <FlexWrapper className="flex-col">
      <Tabs
        className="items-center"
        onValueChange={(value) => handleTabClick(value as AuthRoute)}
        value={activeTab}
      >
        <TabsList variant="line">
          <TabsTrigger value="signIn">SIGN IN</TabsTrigger>
          <TabsTrigger value="signUp">SIGN UP</TabsTrigger>
        </TabsList>
      </Tabs>
      {children}
    </FlexWrapper>
  );
}

export default AuthLayout;
