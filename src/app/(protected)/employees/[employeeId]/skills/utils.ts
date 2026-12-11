import type { SkillData } from "@/types";

function normalizeSkills(skillData: SkillData[] = []) {
  const categories: number[] = Array.from(
    new Set(skillData.map((skill: SkillData) => skill.categoryId)),
  );

  const skillByCategoryArr = categories.reduce<Record<number, SkillData[]>>(
    (obj: Record<number, SkillData[]>, catId: number) => {
      obj[catId] = skillData?.filter(
        (skill: SkillData) => skill.categoryId === catId,
      );
      return obj;
    },
    {},
  );

  return { categories, skillByCategoryArr };
}

export { normalizeSkills };
