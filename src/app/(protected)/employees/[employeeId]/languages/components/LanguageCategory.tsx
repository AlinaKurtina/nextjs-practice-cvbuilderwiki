import React, { useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { LanguageData, Proficiency } from "@/types";
import SelectableWrapper from "../../../../../../components/common/Dialog/SelectableWrapper";
import ProgressBar, {
  type IndicatorValuesType,
} from "../../../../../../components/common/SkillPage/ProgressBar";
import useLanguagesStore from "../stores";
import UpdateProfileLanguage from "./UpdateProfileLanguage";

interface Props {
  langArr: LanguageData[] | undefined;
  langCategory: string;
}

const PROFICIENCY_TO_INDICATOR_VALUE: Record<Proficiency, IndicatorValuesType> = {
  A1: 1,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 3,
  C2: 4,
  Native: 5,
};

function LanguageCategory({ langArr, langCategory }: Props) {
  const { toggleItem, areSelectable, selectedItems } = useLanguagesStore();
  const [openDialog, setOpenDialog] = useState(false);
  return (
    <FlexWrapper className="p-10 flex-col">
      <span>{langCategory}</span>
      <FlexWrapper className="gap-10">
        {langArr?.map((lang: LanguageData) => (
          <React.Fragment key={lang.name}>
            <SelectableWrapper
              handleSelect={() => toggleItem(lang.name)}
              isSelected={selectedItems.includes(lang.name)}
              areSelectable={areSelectable}
              handleUpdate={() => setOpenDialog(true)}
            >
              <ProgressBar
                name={lang.name}
                indicatorValue={PROFICIENCY_TO_INDICATOR_VALUE[lang.proficiency]}
              />
            </SelectableWrapper>
            <UpdateProfileLanguage
              langName={lang.name}
              open={openDialog}
              setOpen={setOpenDialog}
            />
          </React.Fragment>
        ))}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default LanguageCategory;