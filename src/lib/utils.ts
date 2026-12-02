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

export { catchError, logout, parseColumn };
