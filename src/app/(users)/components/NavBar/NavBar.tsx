/** biome-ignore-all lint/suspicious/noArrayIndexKey: this array won't be ever changed */
"use client";

import { FileUser, Languages, TrendingUp, Users } from "lucide-react";
import Link from "next/link";
import type React from "react";
import Card from "@/components/common/Card";
import FlexWrapper from "@/components/common/FlexWrapper";
import { NavigationMenu } from "@/components/ui/navigation-menu";
import NavItem from "./NavItem";
import UserInfo from "./UserInfo";
import Logo from "@/components/common/Logo";

interface NavLink {
  title: string;
  component: React.ReactElement;
  link?: string;
}

const NAV: NavLink[] = [
  {
    title: "Employees",
    component: <Users className="text-(--main-gray-dark)" />,
    link: "/employees",
  },
  {
    title: "Skills",
    component: <TrendingUp className="text-(--main-gray-dark)" />,
    link: "/skills",
  },
  {
    title: "Languages",
    component: <Languages className="text-(--main-gray-dark)" />,
    link: "/languages",
  },
  {
    title: "CVs",
    component: <FileUser className="text-(--main-gray-dark)" />,
    link: "/cvs",
  },
];

function NavBar() {
  return (
    <Card className="w-fit flex-col h-screen mr-auto absolute left-0 px-0">
      <FlexWrapper className="flex-col py-5 h-full">
        <Logo />
        <NavigationMenu className="flex-col h-100dvh w-fit justify-baseline items-start mt-0.5 list-none z-1">
          {NAV.map((link, i) =>
            link.link ? (
              <Link key={i} href={link.link}>
                <NavItem title={link.title} className="flex items-center gap-3 group">
                  {link.component} 
                  <span className="text-(--main-gray-dark) group-hover:text-black">{link.title}</span></NavItem>
              </Link>
            ) : (
              <NavItem key={i} title={link.title}>
                {link.component}
              </NavItem>
            ),
          )}
        </NavigationMenu>
        <UserInfo />
      </FlexWrapper>
    </Card>
  );
}

export default NavBar;
