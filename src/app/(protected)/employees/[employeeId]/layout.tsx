"use client";

import { useRouter } from "next/navigation";
import { type PropsWithChildren, Suspense, useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROUTES } from "@/lib/routes";
import type { ProfileRoute } from "@/types";

const PROFILE_TABS = [
  {
    title: "profile",
    link: "/profile",
  },
  {
    title: "skills",
    link: "/skills",
  },
  {
    title: "languages",
    link: "/languages",
  },
];

function EmployeeProfileLayout({ children }: PropsWithChildren) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileRoute>("profile");

  function handleTabClick(value: ProfileRoute) {
    setActiveTab(value);
    return router.push(ROUTES.profile[value]);
  }

  return (
    <FlexWrapper className="flex-col">
      <Tabs onValueChange={handleTabClick} value={activeTab}>
        <TabsList variant="line">
          {PROFILE_TABS.map((tab, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: this array will not change
            <TabsTrigger key={i} value={tab.title}>
              {tab.title.toUpperCase()}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Suspense fallback={<Loader />}>{children}</Suspense>
    </FlexWrapper>
  );
}

export default EmployeeProfileLayout;
