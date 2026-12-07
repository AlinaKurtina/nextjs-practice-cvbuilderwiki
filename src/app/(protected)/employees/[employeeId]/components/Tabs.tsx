// components/profile/ProfileTabs.tsx
"use client";

import { useQuery } from "@apollo/client/react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { ProfileRoute, UserData } from "@/types";
import { PROFILE_QUERY } from "../profile/page";

const PROFILE_TABS = [
  { title: "profile" },
  { title: "skills" },
  { title: "languages" },
  { title: "cvs", currentUser: true },
];

function MyTabs() {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const pathArr = pathname.split("/");
  const currentTab = pathArr[pathArr.length - 1];
  const [activeTab, setActiveTab] = useState<ProfileRoute>(
    (currentTab as ProfileRoute) ?? "profile",
  );
  const [mounted, setMounted] = useState(false);

  const { data } = useQuery(PROFILE_QUERY, {
    variables: { input: params.employeeId },
    fetchPolicy: "cache-first",
  });
  const { getNewItem } = useLocalStorage();

  useEffect(() => {
    setMounted(true);
  }, []);

  const userId = mounted ? getNewItem<UserData>("userData")?.id : undefined;
  const isCurrentProfile = Boolean(userId && userId === data?.profile.id);

  function handleTabClick(value: ProfileRoute) {
    setActiveTab(value);
    router.push(value);
  }

  const visibleTabs = PROFILE_TABS.filter(
    (tab) => !tab.currentUser || isCurrentProfile,
  );

  return (
    <Tabs onValueChange={handleTabClick} value={activeTab}>
      <TabsList variant="line">
        {visibleTabs.map((tab) => (
          <TabsTrigger key={tab.title} value={tab.title}>
            {tab.title.toUpperCase()}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

export default MyTabs;
