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

export { catchError, logout };
