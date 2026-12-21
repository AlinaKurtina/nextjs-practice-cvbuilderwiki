import type { SkillData } from "@/types";

export { cn } from "cn";

function catchError<T extends Record<string, string>>(
  errorMessage: string,
  map: T,
) {
  return map[errorMessage] ?? errorMessage;
}

function parseColumn(str: string) {
  const strArray = str.split("_");
  return `${strArray[0].split("")[0].toUpperCase() + strArray[0].slice(1)} ${strArray[1].split("")[0].toUpperCase() + strArray[1].slice(1)}`;
}

async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });
}

function getCurrentUserId<T>(userId?: T) {
  if (typeof document === "undefined") {
    return { currentUserId: NaN, isCurrentUser: false };
  }

  const rawValue = document.cookie
    .split("; ")
    .find((row) => row.startsWith("user_id="))
    ?.split("=")[1];

  const currentUserId = rawValue ? Number(rawValue) : NaN;
  const isCurrentUser = currentUserId === Number(userId);

  return { currentUserId, isCurrentUser };
}

// biome-ignore lint/suspicious/noExplicitAny: it could literally be ANYthing
function extractByKey(arr: any[], key: string) {
  if (arr === undefined || arr.length === 0) return;
  return arr.map((item) => item[key]);
}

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

export {
  catchError,
  parseColumn,
  fileToBase64,
  getCurrentUserId,
  extractByKey,
  normalizeSkills,
};
