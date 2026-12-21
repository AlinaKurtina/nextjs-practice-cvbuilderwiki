"use client";

import { useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { clearAuthSession } from "@/app/actions/auth";
import OptionsDropdown from "@/components/common/OptionsDropdown";
import { Button } from "@/components/ui/button";
import { getCurrentUserId } from "@/lib/utils";
import type { Action } from "@/types";

function UserInfoOptionsDropdown({ children }: PropsWithChildren) {
  const router = useRouter();
  const { currentUserId } = getCurrentUserId();
  const USER_INFO_ACTIONS: Action[] = [
    {
      title: "Profile",
      callback: () => router.push(`/employees/${currentUserId}/profile`),
    },
    {
      title: "Settings",
      callback: () => router.push("/settings"),
    },
    {
      title: "Logout",
      callback: async () => {
        await clearAuthSession();
        router.replace("/sign-in");
      },
    },
  ];

  return (
    <OptionsDropdown
      actions={USER_INFO_ACTIONS}
      buttonTrigger={
        <Button variant="ghost" className="font-extralight">
          {children}
        </Button>
      }
    />
  );
}

export default UserInfoOptionsDropdown;
