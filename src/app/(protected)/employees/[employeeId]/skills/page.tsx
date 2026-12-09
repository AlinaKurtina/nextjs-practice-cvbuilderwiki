"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import type { ParamValue } from "next/dist/server/request/params";
import { useParams } from "next/navigation";
import type { Key } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { getCurrentUserId } from "@/lib/utils";
import type { SkillData } from "@/types";
import AddProfileSkill from "./components/AddProfileSkill";
import RemoveProfileSkill from "./components/RemoveProfileSkill";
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
  const { isCurrentUser } = getCurrentUserId<ParamValue>(params.employeeId);

  if (loading) return <Loader />;

  const skills = data?.profile.skills ?? [];

  const categories: number[] = Array.from(
    new Set(skills.map((skill: SkillData) => skill.categoryId)),
  );

  const skillByCategoryArr = categories.reduce<Record<number, SkillData[]>>(
    (obj: Record<number, SkillData[]>, catId: number) => {
      obj[catId] = skills.filter(
        (skill: SkillData) => skill.categoryId === catId,
      );
      return obj;
    },
    {},
  );

  return (
    <FlexWrapper className="flex-col overflow-y-scroll max-h-[80dvh]">
      {error && <ErrorSpan errorMessage="Failed to fetch languages." />}
      {categories.map((catId) => (
        <SkillCategory
          key={catId as Key}
          skillCategory={String(catId)}
          skillsArr={skillByCategoryArr[catId]}
        />
      ))}
      {isCurrentUser && (
        <FlexWrapper className="justify-end mr-70">
          <AddProfileSkill />
          <RemoveProfileSkill />
        </FlexWrapper>
      )}
    </FlexWrapper>
  );
}

export default SkillsPage;
