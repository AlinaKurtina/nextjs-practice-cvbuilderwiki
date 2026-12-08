import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { SkillData } from "@/types";
import ProgressBar from "./ProgressBar";
import { useSkillsStore } from "../stores";
import SelectableWrapper from "../../components/Dialog/SelectableWrapper";

interface Props {
  skillCategory: string;
  skillsArr: SkillData[];
}

const GET_CATEGORIES: TypedDocumentNode = gql`
query skillCategories {
  skillCategories {
    id
    name
    order
  }
}
`;

function SkillCategory({ skillCategory, skillsArr }: Props) {
  const { data, loading } = useQuery(GET_CATEGORIES);
  const { toggleItem, areSelectable, selectedItems } = useSkillsStore();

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
        {loading ? "Getting the category..." : categoriesById[skillCategory]}
      </span>
      <FlexWrapper className="gap-10">
        {skillsArr.map((skill) => (
          <SelectableWrapper
            key={skill.name}
            isSelected={selectedItems.includes(skill.name)}
            handleSelect={() => toggleItem(skill.name)}
          >
            <ProgressBar name={skill.name} mastery={skill.mastery} />
          </SelectableWrapper>
        ))}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default SkillCategory;
