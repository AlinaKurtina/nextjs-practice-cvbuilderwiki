"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import sadMonitor from "/public/sadMonitor.svg";

function NotFound() {
  const router = useRouter();
  return (
    <FlexWrapper className="flex-col items-center mt-[25dvh] gap-5">
      <Image src={sadMonitor} alt="sadMonitor" />
      <h2 className="text-3xl">Hmm...</h2>
      <p>
        This doesn’t seem to be the page you were looking for. Let’s get you
        back on track.
      </p>
      <CommonButton handleClick={() => router.back()}>GO BACK</CommonButton>
    </FlexWrapper>
  );
}

export default NotFound;
