import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { GET_CV_SKILLS } from "@/app/(protected)/cvs/[cvId]/skills/page";
import { extractByKey, getCurrentUserId } from "@/lib/utils";
import type { idType, SkillData } from "@/types";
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

interface Props {
  cvId?: idType;
}

function useSkillData({ cvId }: Props = {}) {
  const { data: skillData } = useQuery(GET_ALL_SKILLS);
  const { currentUserId } = getCurrentUserId();
  const { data: userSkills } = useQuery(GET_USER_SKILLS, {
    variables: { input: currentUserId },
    skip: !currentUserId,
  });
  const { data: cvSkills } = useQuery(GET_CV_SKILLS, {
    variables: {
      input: cvId,
    },
    skip: !cvId,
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
  const cvSkillsArr = extractByKey(cvSkills?.cv.skills, "name");
  const availableCvSkills = userSkillsArr?.filter(
    (skill: SkillData) => !cvSkillsArr?.includes(skill),
  );

  return {
    userSkillsArr,
    currentUserId,
    availableSkills,
    categoryBySkillArr,
    availableCvSkills,
  };
}

export default useSkillData;
