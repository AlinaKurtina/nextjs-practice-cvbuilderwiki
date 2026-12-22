"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCurrentUserId } from "@/lib/utils";
import type { ProfileRoute } from "@/types";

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

  useEffect(() => {
    setMounted(true);
  }, []);

  const { isCurrentUser } = getCurrentUserId(params.employeeId);

  function handleTabClick(value: ProfileRoute) {
    if (value === "cvs") {
      router.push("/cvs");
      return;
    }
    router.push(value);
  }

  const visibleTabs = tabs.filter(
    (tab) => !tab.currentUser || (mounted && isCurrentUser),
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
