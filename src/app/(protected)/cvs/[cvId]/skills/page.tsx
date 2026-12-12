"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import AllSkillsPage from "@/app/(protected)/components/SkillPage/AllSkillsPage";
import { normalizeSkills } from "@/app/(protected)/employees/[employeeId]/skills/utils";
import Loader from "@/components/common/Loader";
import AddCvSkill from "./components/AddCvSkill";
import RemoveCvSkills from "./components/RemoveCvSkills";

export const GET_CV_SKILLS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
  skills {
  name
  categoryId
  mastery
  }
  }
}
`;

function CvSkillsPage() {
  const params = useParams();
  const { data, error, loading } = useQuery(GET_CV_SKILLS, {
    variables: {
      input: params.cvId,
    },
  });
  const { categories, skillByCategoryArr } = normalizeSkills(data?.cv?.skills);

  if (loading) return <Loader />;

  return (
    <AllSkillsPage
      categories={categories}
      skillByCategoryArr={skillByCategoryArr}
      error={error}
      addSkillButton={<AddCvSkill id={params.cvId as string} />}
      removeSkillsButton={<RemoveCvSkills id={params.cvId as string} />}
      isProfile={false}
    />
  );
}

export default CvSkillsPage;
