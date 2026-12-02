"use client";

export const instant = false;

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type PropsWithChildren, useEffect, useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import NavBar from "./components/NavBar/NavBar";

function MainLayout({ children }: PropsWithChildren) {
  const router = useRouter();
  const { getNewItem } = useLocalStorage();
  const [isReady, setIsReady] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: we don't need them on states
  useEffect(() => {
    const userData = getNewItem<{ access_token?: string }>("userData");

    if (userData?.access_token) {
      setIsReady(true);
    } else {
      router.replace("/sign-in");
    }
  }, [router]);

  if (!isReady)
    return (
      <Link href={"/sign-in"}>
        Please, <span className="underline text-(--main-red)">log in</span> to
        see the contents of this page.
      </Link>
    );

  return (
    <FlexWrapper className="justify-between w-screen">
      <NavBar />
      <FlexWrapper className="w-full flex-col gap-5 mt-6.5 ml-2.5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink className="text-black hover:text-(--main-red)">
                Employees
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        {children}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default MainLayout;
