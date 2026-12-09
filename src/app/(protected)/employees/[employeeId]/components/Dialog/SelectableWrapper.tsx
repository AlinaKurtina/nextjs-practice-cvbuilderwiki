import { cn } from "cn";
import type { PropsWithChildren } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";

interface Props extends PropsWithChildren {
  isSelected: boolean;
  handleSelect: () => void;
  areSelectable: boolean;
  handleUpdate: () => void;
}

function SelectableWrapper({
  children,
  isSelected,
  handleSelect,
  areSelectable,
  handleUpdate,
}: Props) {
  return (
    <FlexWrapper
      className={cn(
        "cursor-pointer rounded-full",
        isSelected ? "bg-(--main-red)/10" : "bg-transparent",
      )}
      onClick={areSelectable ? handleSelect : handleUpdate}
    >
      {children}
    </FlexWrapper>
  );
}

export default SelectableWrapper;
