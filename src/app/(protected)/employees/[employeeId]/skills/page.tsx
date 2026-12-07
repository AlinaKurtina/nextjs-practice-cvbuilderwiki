"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { SkillData, UserData } from "@/types";
import AddProfileSkill from "./components/AddProfileSkill";
import SkillCategory from "./components/SkillCategory";

export const GET_USER_SKILLS: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    skills {
      name
      categoryId
      mastery 
    }
  }
}
`;

function SkillsPage() {
  const params = useParams();
  const { data, loading, error } = useQuery(GET_USER_SKILLS, {
    variables: {
      input: params.employeeId,
    },
  });
  const { getNewItem } = useLocalStorage();
  const currentId = getNewItem<UserData>("userData")?.id;
  const isCurrentUser = currentId === params.employeeId;

  if (loading) return <Loader />;

  const skills = data?.profile.skills ?? [];

  const categories = Array.from(
    new Set(skills.map((skill: SkillData) => skill.categoryId)),
  );

  const skillByCategoryArr = categories.reduce<Record<number, SkillData[]>>(
    (arr, catId: number) => {
      arr[catId] = skills.filter(
        (skill: SkillData) => skill.categoryId === catId,
      );
      return arr;
    },
    {},
  );

  return (
    <FlexWrapper className="flex-col overflow-y-scroll max-h-[80dvh]">
      {error && <ErrorSpan errorMessage="Failed to fetch languages." />}
      {categories.map((catId) => (
        <SkillCategory
          key={catId}
          skillCategory={String(catId)}
          skillsArr={skillByCategoryArr[catId]}
        />
      ))}
      {isCurrentUser && <AddProfileSkill />}
    </FlexWrapper>
  );
}

export default SkillsPage;
