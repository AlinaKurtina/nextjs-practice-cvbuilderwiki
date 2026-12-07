import FlexWrapper from "@/components/common/FlexWrapper";
import type { LanguageData, Mastery } from "@/types";
import ProgressBar from "../../skills/components/ProgressBar";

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
  Native: "Expert"
}

function LanguageCategory({ langArr, langCategory }: Props) {
  return (
    <FlexWrapper className="p-10 flex-col">
      <span>{langCategory}</span>
      <FlexWrapper className="gap-10">
        {langArr?.map((lang: LanguageData) => (
          <ProgressBar
            key={lang.name}
            name={lang.name}
            mastery={PROFICIENCY_TO_MASTERY[lang.proficiency] as Mastery}
          />
        ))}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default LanguageCategory;
