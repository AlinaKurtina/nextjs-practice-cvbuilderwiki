import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { getCurrentUserId } from "@/lib/utils";
import type { SkillData } from "@/types";
import { GET_USER_SKILLS } from "../page";

export const GET_ALL_SKILLS: TypedDocumentNode = gql`
query skills {
  skills {
    items {
      id
      name
      category_name
      category {
        id
      }
    }
  }
}
`;

export const ALL_MASTERY_LEVELS = [
  "Novice",
  "Advanced",
  "Competent",
  "Proficient",
  "Expert",
];

function useSkillData() {
  const { data: skillData } = useQuery(GET_ALL_SKILLS);
  const { currentUserId } = getCurrentUserId();
  const { data: userSkills } = useQuery(GET_USER_SKILLS, {
    variables: {
      input: currentUserId,
    },
    // fetchPolicy: "cache-first",
  });

  const userSkillsArr = userSkills?.profile.skills.map(
    (skill: SkillData) => skill.name,
  );
  const availableSkills = skillData?.skills.items.filter(
    (skill: SkillData) => !userSkillsArr?.includes(skill.name),
  );
  const categoryBySkillArr = skillData?.skills.items.reduce(
    (obj: Record<string, string | undefined>, skill: SkillData) => {
      obj[skill.name] = skill?.category?.id;
      return obj;
    },
    {},
  );

  return {
    userSkillsArr,
    currentUserId,
    availableSkills,
    categoryBySkillArr,
  };
}

export default useSkillData;
