"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type PropsWithChildren, Suspense, useEffect, useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import Breadcrumbs from "./components/Breadcrumbs/Breadcrumbs";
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

  return (
    <Suspense fallback={<Loader />}>
      <FlexWrapper className="justify-between w-screen">
        <NavBar />
        <FlexWrapper className="w-full flex-col gap-5 mt-6.5 ml-2.5">
          <Breadcrumbs />
          {!isReady ? (
            <Link href={"/sign-in"}>
              Please,{" "}
              <span className="underline text-(--main-red)">log in</span> to see
              the contents of this page.
            </Link>
          ) : null}
          {children}
        </FlexWrapper>
      </FlexWrapper>
    </Suspense>
  );
}

export default MainLayout;
