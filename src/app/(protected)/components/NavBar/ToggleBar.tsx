import { ChevronRight } from "lucide-react";
import FlexWrapper from "@/components/common/FlexWrapper";

interface Props {
  isShown: boolean;
  handleClick: () => void;
}

function ToggleBar({ isShown, handleClick }: Props) {
  return (
    <FlexWrapper className="w-full justify-end">
      <ChevronRight
        className={`text-(--main-gray-dark) size-4.5 hover:bg-(--main-gray)/50 rounded-full cursor-pointer transition-colors duration-150 ease-in ${isShown ? "rotate-180" : ""}`}
        onClick={handleClick}
      />
    </FlexWrapper>
  );
}

export default ToggleBar;
