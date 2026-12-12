"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import type { ParamValue } from "next/dist/server/request/params";
import { useParams } from "next/navigation";
import AllSkillsPage from "@/app/(protected)/components/SkillPage/AllSkillsPage";
import Loader from "@/components/common/Loader";
import { getCurrentUserId } from "@/lib/utils";
import AddProfileSkill from "./components/AddProfileSkill";
import RemoveProfileSkill from "./components/RemoveProfileSkill";
import { normalizeSkills } from "./utils";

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

  const { categories, skillByCategoryArr } = normalizeSkills(skills);

  return (
    <AllSkillsPage
      isCurrentUser={isCurrentUser}
      categories={categories}
      skillByCategoryArr={skillByCategoryArr}
      error={error}
      addSkillButton={<AddProfileSkill />}
      removeSkillsButton={<RemoveProfileSkill />}
      isProfile={true}
    />
  );
}

export default SkillsPage;
