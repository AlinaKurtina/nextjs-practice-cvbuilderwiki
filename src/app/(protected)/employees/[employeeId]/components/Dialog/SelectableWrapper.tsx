import { cn } from "cn";
import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";

interface Props extends PropsWithChildren {
  isSelected: boolean;
  handleSelect: () => void;
  areSelectable: boolean;
}

function SelectableWrapper({
  children,
  isSelected,
  handleSelect,
  areSelectable,
}: Props) {
  return (
    <FlexWrapper
      className={cn(
        "cursor-pointer rounded-full",
        isSelected ? "bg-(--main-red)/20" : "bg-transparent",
      )}
      onClick={areSelectable ? handleSelect : undefined}
    >
      {children}
    </FlexWrapper>
  );
}

export default SelectableWrapper;
