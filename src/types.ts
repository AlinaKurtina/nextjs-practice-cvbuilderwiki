// TODO: SORT ALL THIS STUFF OUT

import type { ROUTES } from "./lib/routes";

interface PropsWithPlaceholder {
  placeholder: string;
}

interface User {
  id?: idType;
}

interface UserData extends User {
  access_token: string;
  refresh_token: string;
}

interface EmployeeDataProps extends User {
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  avatar: string;
}

interface Profile extends User {
  first_name: string;
  last_name: string;
  avatar: string;
}

interface Department {
  name: string;
}

interface Position {
  name: string;
}

interface EmployeeData {
  profile: Profile;
  email: string;
  department: Department;
  position: Position;
}

type Mastery = "Novice" | "Advanced" | "Competent" | "Proficient" | "Expert";

interface SkillData {
  name: string;
  categoryId: number;
  mastery: Mastery;
  category?: { id: string };
}

type Proficiency = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";

interface LanguageData {
  name: string;
  proficiency: Proficiency;
}

interface CvData {
  id: idType;
  name: string;
  education: string;
  employee: string;
  description: string;
}

interface ProjectData {
  id?: idType;
  name: string;
  domain: string;
  start_date: string;
  end_date: string;
  description: string;
  environment?: string | string[];
  roles?: string[];
  responsibilities?: string[];
}

interface Action {
  title: string;
  callback: () => void;
}

interface SearchSortProps {
  search: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  page: number;
  cvId?: idType;
}

interface TablePageProps {
  searchParams: Promise<SearchSortProps>;
}

type AuthRoute = "signIn" | "signUp";

type ProfileRoute = keyof typeof ROUTES.profile;

type Distribution = Record<string, string[]>;

type idType = string | number;

export type {
  PropsWithPlaceholder,
  AuthRoute,
  UserData,
  EmployeeDataProps,
  EmployeeData,
  ProfileRoute,
  Profile,
  Distribution,
  Mastery,
  SkillData,
  Proficiency,
  LanguageData,
  CvData,
  idType,
  ProjectData,
  Action,
  SearchSortProps,
  TablePageProps
};
