import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import React, { useState } from "react";
import UpdateCvSkill from "@/app/(protected)/cvs/[cvId]/skills/components/UpdateCvSkill";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { Mastery, SkillData } from "@/types";
import SelectableWrapper from "../../../../../../components/common/Dialog/SelectableWrapper";
import ProgressBar, {
  type IndicatorValuesType,
} from "../../../../../../components/common/ProgressBar";
import { useSkillsStore } from "../stores";
import UpdateProfileSkill from "./UpdateProfileSkill";

interface Props {
  skillCategory: string;
  skillsArr: SkillData[];
  isProfile: boolean;
}

export const GET_CATEGORIES: TypedDocumentNode = gql`
query skillCategories {
  skillCategories {
    id
    name
    order
  }
}
`;

const MASTERY_TO_INDICATOR_VALUES: Record<Mastery, IndicatorValuesType> = {
  Novice: 1,
  Competent: 2,
  Advanced: 3,
  Proficient: 4,
  Expert: 5,
};

function SkillCategory({ skillCategory, skillsArr, isProfile }: Props) {
  const { data, loading } = useQuery(GET_CATEGORIES);
  const { toggleItem, areSelectable, selectedItems } = useSkillsStore();
  const [openDialog, setOpenDialog] = useState(false);

  const categoriesById = data?.skillCategories.reduce(
    (obj: Record<string, string>, cat: Record<string, string>) => {
      obj[cat.id] = cat.name;
      return obj;
    },
    {},
  );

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
