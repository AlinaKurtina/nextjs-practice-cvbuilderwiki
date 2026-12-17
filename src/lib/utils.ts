import type { SkillData } from "@/types";

export { cn } from "cn";

async function refreshTokens(): Promise<string> {
  const raw = localStorage.getItem("userData");
  const userData = raw ? JSON.parse(raw) : null;
  const refreshToken = userData?.refresh_token;

  if (!refreshToken) throw new Error("No refresh token");

  // biome-ignore lint/style/noNonNullAssertion: there's no way it would be null
  const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${refreshToken}`,
    },
    body: JSON.stringify({
      query: `
        mutation updateToken {
          updateToken {
            access_token
            refresh_token
          }
        }
      `,
    }),
  });

  const { data, errors } = await res.json();
  if (errors || !data?.updateToken?.access_token) {
    throw new Error("Refresh failed");
  }

  localStorage.setItem(
    "userData",
    JSON.stringify({
      ...userData,
      access_token: data.updateToken.access_token,
      refresh_token: data.updateToken.refresh_token,
    }),
  );

  return data.updateToken.access_token;
}

function catchError<T extends Record<string, string>>(
  errorMessage: string,
  map: T,
) {
  return map[errorMessage] ?? "Something went wrong.";
}

function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("userData");
  window.location.replace("/sign-in");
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
  const userData =
    typeof window !== "undefined"
      ? (localStorage.getItem("userData") ?? "{}")
      : "{}";
  const currentUserId: number = Number(JSON.parse(userData)?.id);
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
  logout,
  parseColumn,
  fileToBase64,
  getCurrentUserId,
  extractByKey,
  refreshTokens,
  normalizeSkills,
};
