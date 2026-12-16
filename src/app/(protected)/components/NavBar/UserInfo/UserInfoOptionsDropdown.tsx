"use client";

import { redirect } from "next/navigation";
import OptionsDropdown from "@/components/common/OptionsDropdown";
import { Button } from "@/components/ui/button";
import { getCurrentUserId } from "@/lib/utils";
import type { Action } from "@/types";
import UserInfo from "./UserInfo";

function UserInfoOptionsDropdown() {
  const { currentUserId } = getCurrentUserId();

  const USER_INFO_ACTIONS: Action[] = [
    {
      title: "Profile",
      callback: () => redirect(`/employees/${currentUserId}/profile`),
    },
    { title: "Settings", callback: () => redirect("/settings") },
    { title: "Logout", callback: () => redirect("/logout") },
  ];

  return (
    <OptionsDropdown
      actions={USER_INFO_ACTIONS}
      buttonTrigger={
        <Button variant="ghost" className="font-extralight">
          <UserInfo />
        </Button>
      }
    />
  );
}

export default UserInfoOptionsDropdown;
