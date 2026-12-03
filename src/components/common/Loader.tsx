"use client";

import { createPortal } from "react-dom";
import { Arc } from "../ui/arc";
import FlexWrapper from "./FlexWrapper";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function Loader() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!isClient) return null;

  return createPortal(
    <FlexWrapper className="fixed top-0 left-0 bg-(--main-gray-dark)/55 w-screen h-screen items-center justify-center">
      <Arc className="text-(--main-red) size-15" />
    </FlexWrapper>,
    window.document.body,
  );
}

export default Loader;
