import type { ErrorLike } from "@apollo/client";
import type { JSX, Key } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { SkillData } from "@/types";
import SkillCategory from "../../employees/[employeeId]/skills/components/SkillCategory";

interface Props {
  error: ErrorLike | undefined;
  categories: number[];
  skillByCategoryArr: Record<number, SkillData[]>;
  isCurrentUser?: boolean;
  addSkillButton: JSX.Element;
  removeSkillsButton: JSX.Element;
  isProfile: boolean;
}

function AllSkillsPage({
  error,
  categories,
  skillByCategoryArr,
  isCurrentUser = true,
  addSkillButton,
  removeSkillsButton,
  isProfile,
}: Props) {
  return (
    <FlexWrapper className="flex-col overflow-y-scroll max-h-[80dvh]">
      {error && <ErrorSpan errorMessage="Failed to fetch skills." />}
      {categories.map((catId) => (
        <SkillCategory
          key={catId as Key}
          skillCategory={String(catId)}
          skillsArr={skillByCategoryArr[catId]}
          isProfile={isProfile}
        />
      ))}
      {isCurrentUser && (
        <FlexWrapper className="justify-end mr-70">
          {addSkillButton}
          {removeSkillsButton}
        </FlexWrapper>
      )}
    </FlexWrapper>
  );
}

export default AllSkillsPage;
