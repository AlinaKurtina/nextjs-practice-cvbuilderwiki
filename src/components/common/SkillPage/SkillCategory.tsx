import React, { useState } from "react";
import UpdateCvSkill from "@/app/(protected)/cvs/[cvId]/skills/components/UpdateCvSkill";
import FlexWrapper from "@/components/common/FlexWrapper";
import useCategoryData from "@/hooks/data/useCategoryData";
import type { Mastery, SkillData } from "@/types";
import SelectableWrapper from "../../../../components/common/Dialog/SelectableWrapper";
import ProgressBar, {
  type IndicatorValuesType,
} from "../../../../components/common/ProgressBar";
import UpdateProfileSkill from "../../employees/[employeeId]/skills/components/UpdateProfileSkill";
import { useSkillsStore } from "../../employees/[employeeId]/skills/stores";

interface Props {
  skillCategory: string;
  skillsArr: SkillData[];
  isProfile: boolean;
}

const MASTERY_TO_INDICATOR_VALUES: Record<Mastery, IndicatorValuesType> = {
  Novice: 1,
  Competent: 2,
  Advanced: 3,
  Proficient: 4,
  Expert: 5,
};

function SkillCategory({ skillCategory, skillsArr, isProfile }: Props) {
  const { categoriesById, loading } = useCategoryData();
  const { toggleItem, areSelectable, selectedItems } = useSkillsStore();
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <FlexWrapper className="p-10 flex-col flex-1 h-50 w-fit">
      <span>
        {loading ? "Getting the category..." : categoriesById?.[skillCategory]}
      </span>
      <FlexWrapper className="gap-10">
        {skillsArr.map((skill) => (
          <React.Fragment key={skill.name}>
            <SelectableWrapper
              isSelected={selectedItems.includes(skill.name)}
              handleSelect={() => toggleItem(skill.name)}
              areSelectable={areSelectable}
              handleUpdate={() => setOpenDialog(true)}
            >
              <ProgressBar
                name={skill.name}
                indicatorValue={MASTERY_TO_INDICATOR_VALUES[skill.mastery]}
              />
            </SelectableWrapper>
            {isProfile ? (
              <UpdateProfileSkill
                skillName={skill.name}
                setOpen={setOpenDialog}
                open={openDialog}
              />
            ) : (
              <UpdateCvSkill
                skillName={skill.name}
                setOpen={setOpenDialog}
                open={openDialog}
              />
            )}
          </React.Fragment>
        ))}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default SkillCategory;
