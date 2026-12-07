import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import type { SkillData } from "@/types";
import ProgressBar from "./ProgressBar";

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

  const categoriesById = data?.skillCategories.reduce((arr, cat) => {
    arr[cat.id] = cat.name;
    return arr;
  }, {});

  return (
    <FlexWrapper className="p-10 flex-col flex-1 h-50 w-fit">
      <span>
        {loading ? "Getting the category..." : categoriesById[skillCategory]}
      </span>
      <FlexWrapper className="gap-10">
        {skillsArr.map((skill) => (
          <ProgressBar
            key={skill.name}
            name={skill.name}
            mastery={skill.mastery}
          />
        ))}
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default SkillCategory;
