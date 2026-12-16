"use client";

import { useQuery } from "@apollo/client/react";
import type { ParamValue } from "next/dist/server/request/params";
import { useParams } from "next/navigation";
import AllSkillsPage from "@/app/(protected)/components/SkillPage/AllSkillsPage";
import Loader from "@/components/common/Loader";
import { GET_USER_SKILLS } from "@/gql/queries/skills/queries";
import { getCurrentUserId } from "@/lib/utils";
import AddProfileSkill from "./components/AddProfileSkill";
import RemoveProfileSkill from "./components/RemoveProfileSkill";
import { normalizeSkills } from "./utils";

function SkillsPage() {
  const params = useParams();
  const { data, loading, error } = useQuery(GET_USER_SKILLS, {
    variables: {
      input: params.employeeId,
    },
  });
  const { isCurrentUser } = getCurrentUserId<ParamValue>(params.employeeId);

  const skills = data?.profile.skills ?? [];

  const { categories, skillByCategoryArr } = normalizeSkills(skills);

  if (loading) return <Loader />;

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
