import React, { useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { LanguageData, Mastery } from "@/types";
import SelectableWrapper from "../../components/Dialog/SelectableWrapper";
import ProgressBar from "../../skills/components/ProgressBar";
import useLanguagesStore from "../stores";
import UpdateProfileLanguage from "./UpdateProfileLanguage";

interface Props {
  langArr: LanguageData[] | undefined;
  langCategory: string;
}

const PROFICIENCY_TO_MASTERY = {
  A1: "Novice",
  A2: "Novice",
  B1: "Advanced",
  B2: "Competent",
  C1: "Competent",
  C2: "Proficient",
  Native: "Expert",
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
                mastery={PROFICIENCY_TO_MASTERY[lang.proficiency] as Mastery}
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
