"use client";

import Image from "next/image";
import CommonButton from "@/components/common/CommonButton";
import FlexWrapper from "@/components/common/FlexWrapper";
import sadMonitor from "/public/sadMonitor.svg";

function NetworkError() {
  return (
    <html lang="en">
      <body>
        <FlexWrapper className="flex-col items-center mt-[25dvh] gap-5">
          <Image src={sadMonitor} alt="sadMonitor" />
          <h2 className="text-3xl">Oops</h2>
          <p>
            Something went wrong. We’re already working on fixing it. Please try
            again or go back.
          </p>
          <CommonButton>RETRY</CommonButton>
        </FlexWrapper>
      </body>
    </html>
  );
}

export default NetworkError;
