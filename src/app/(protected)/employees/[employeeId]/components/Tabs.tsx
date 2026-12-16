"use client";

import { useQuery } from "@apollo/client/react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PROFILE_QUERY } from "@/gql/queries/employees/queries";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { ProfileRoute, UserData } from "@/types";

interface TabData {
  title: string;
  currentUser?: boolean;
}

interface Props {
  tabs: TabData[];
}

function MyTabs({ tabs }: Props) {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const pathArr = pathname.split("/");
  const currentTab = pathArr[pathArr.length - 1];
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
    router.push(value);
  }

  const visibleTabs = tabs.filter(
    (tab) => !tab.currentUser || isCurrentProfile,
  );

  return (
    <Tabs onValueChange={handleTabClick} value={currentTab}>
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
