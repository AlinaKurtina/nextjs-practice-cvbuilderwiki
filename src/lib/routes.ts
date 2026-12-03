export const ROUTES = {
  auth: {
    signIn: "/sign-in",
    signUp: "/sign-up",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
    verifyEmail: "/verify-email",
  },
  main: {
    employees: "/employees",
    skills: "/skills",
    languages: "/languages",
    cvs: "/cvs"
  },
  profile: {
    profile: "/profile",
    skills: "/skills",
    languages: "/languages"
  }
} as const;

export default { ROUTES };
