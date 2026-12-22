/** biome-ignore-all lint/suspicious/noArrayIndexKey: this array won't be ever changed */
"use client";

import { FileUser, Languages, Loader, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useEffect, useState } from "react";
import Card from "@/components/common/Card";
import FlexWrapper from "@/components/common/FlexWrapper";
import Logo from "@/components/common/Logo";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import { ROUTES } from "@/lib/routes";
import type { idType } from "@/types";
import NavItem from "./NavItem";
import ToggleBar from "./ToggleBar";
import UserInfo from "./UserInfo/UserInfo";
import UserInfoOptionsDropdown from "./UserInfo/UserInfoOptionsDropdown";
import { getCurrentUserId } from "@/lib/utils";

interface NavLink {
  title: string;
  component: React.ReactElement;
  link?: string;
}

const GENERATE_NAV = (employeeId: idType): NavLink[] => [
  {
    title: "Employees",
    component: <Users className="text-(--main-gray-dark)" />,
    link: ROUTES.main.employees,
  },
  {
    title: "Skills",
    component: <TrendingUp className="text-(--main-gray-dark)" />,
    link: `/employees/${employeeId}/skills`,
  },
  {
    title: "Languages",
    component: <Languages className="text-(--main-gray-dark)" />,
    link: `/employees/${employeeId}/languages`,
  },
  {
    title: "CVs",
    component: <FileUser className="text-(--main-gray-dark)" />,
    link: ROUTES.main.cvs,
  },
];

function NavBar() {
  const [isShown, setIsShown] = useState(true);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loader />;
  }

  const { currentUserId } = getCurrentUserId();
  const NAV = GENERATE_NAV(currentUserId);

  return (
    <Card className="w-fit flex-col h-screen mr-auto px-0 pr-5">
      <FlexWrapper className="flex-col py-5 h-full">
        {isShown && <Logo />}
        <ToggleBar isShown={isShown} handleClick={() => setIsShown(!isShown)} />
        {isShown && (
          <>
            <NavigationMenu className="flex-col h-100dvh w-fit justify-baseline items-start mt-0.5 list-none z-1">
              {NAV.map((link, i) =>
                link.link ? (
                  <Link key={i} href={link.link} className="w-full">
                    <NavItem
                      title={link.title}
                      className="flex items-center gap-3 group w-full"
                    >
                      {link.component}
                      <span className="text-(--main-gray-dark) group-hover:text-black">
                        {link.title}
                      </span>
                    </NavItem>
                  </Link>
                ) : (
                  <NavItem key={i} title={link.title}>
                    {link.component}
                  </NavItem>
                ),
              )}
            </NavigationMenu>
            <UserInfoOptionsDropdown>
              <UserInfo />
            </UserInfoOptionsDropdown>
          </>
        )}
      </FlexWrapper>
    </Card>
  );
}

export default NavBar;
