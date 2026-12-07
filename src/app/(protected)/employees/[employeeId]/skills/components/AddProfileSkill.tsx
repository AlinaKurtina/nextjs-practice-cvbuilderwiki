import { gql, type TypedDocumentNode } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import type { SubmitEvent } from "react";
import { useLocalStorage } from "@/hooks/helpers/useLocalStorage";
import type { SkillData, UserData } from "@/types";
import AddRemoveButtons from "../../components/AddRemoveButton";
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

const ALL_MASTERY_LEVELS = [
  "Novice",
  "Advanced",
  "Competent",
  "Proficient",
  "Expert",
];

const ADD_PROFILE_SKILL: TypedDocumentNode = gql`
mutation addProfileSkill($input: AddProfileSkillInput!) {
  addProfileSkill(skill: $input) {
    skills {
      name
      mastery
    }
  }
}
`;

function AddProfileSkill() {
  const { data: skillData } = useQuery(GET_ALL_SKILLS);
  const { getNewItem } = useLocalStorage();
  const userId = getNewItem<UserData>("userData")?.id;
  const { data: userSkills } = useQuery(GET_USER_SKILLS, {
    variables: {
      input: userId,
    },
    fetchPolicy: "cache-first",
  });
  const [addProfileSkill, { loading, error }] = useMutation(ADD_PROFILE_SKILL);
  const userSkillsArr = userSkills?.profile.skills.map((skill) => skill.name);
  const availableSkills = skillData?.skills.items.filter(
    (skill) => !userSkillsArr.includes(skill.name),
  );
  const categoryBySkillArr = availableSkills?.reduce((obj, skill) => {
    obj[skill.name] = skill.category.id;
    return obj;
  }, {});

  function handleAddSkill(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const input = {
      userId: userId,
      name: formData.get("skills"),
      categoryId: categoryBySkillArr[formData.get("skills") as string],
      mastery: formData.get("skill mastery"),
    };
    console.log(input);
    addProfileSkill({
      variables: {
        input: {
          userId: userId,
          name: formData.get("skills"),
          categoryId: categoryBySkillArr[formData.get("skills") as string],
          mastery: formData.get("skill mastery"),
        },
      },
    });
  }

  return (
    <AddRemoveButtons
      item="Skills"
      itemValue="Skill Mastery"
      dialogTitle="Add skill"
      selectionItems={
        availableSkills?.map((skill: SkillData) => skill.name) ?? []
      }
      selectionItemsValues={ALL_MASTERY_LEVELS}
      handleAdd={handleAddSkill}
    />
  );
}

export default AddProfileSkill;
