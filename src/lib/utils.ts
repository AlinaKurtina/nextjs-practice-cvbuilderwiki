export { cn } from "cn";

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



export {
  catchError,
  logout,
  parseColumn,
  fileToBase64,
  getCurrentUserId,
  extractByKey,
};
