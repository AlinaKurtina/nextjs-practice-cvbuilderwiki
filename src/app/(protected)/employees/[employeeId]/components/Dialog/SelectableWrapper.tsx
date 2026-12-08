import { cn } from "cn";
import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";

interface Props extends PropsWithChildren {
  isSelected: boolean;
  handleSelect: () => void;
}

function SelectableWrapper({ children, isSelected, handleSelect }: Props) {
  return (
    <FlexWrapper
      className={cn(
        "cursor-pointer rounded-full",
        isSelected ? "bg-(--main-red)/20" : "bg-transparent",
      )}
      onClick={handleSelect}
    >
      {children}
    </FlexWrapper>
  );
}

export default SelectableWrapper;
