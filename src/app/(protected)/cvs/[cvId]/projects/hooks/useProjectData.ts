import { skipToken, useQuery } from "@apollo/client/react";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import type { idType, ProjectData } from "@/types";

function useProjectData(
  searchParams?:
    | NoInfer<{
        // biome-ignore lint/suspicious/noExplicitAny: it mirrors Apollo-Client-assigned type
        [key: string]: any;
      }>
    | undefined,
  cvId?: idType,
) {
  const {
    data: projectsData,
    loading: projectsLoading,
    error: projectsError,
  } = useQuery(GET_ALL_CV_PROJECTS, {
    variables: { input: searchParams },
  });
  const {
    data: cvProjectsData,
    loading: cvProjectsDataLoading,
    error: cvProjectsDataError,
  } = useQuery(
    GET_USER_CV_PROJECTS,
    cvId ? { variables: { input: cvId } } : skipToken,
  );

  const projectsMap = new Map(
    projectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  );

  // full info only on projects ALREADY in CV
  const mergedCVProjectData = cvProjectsData?.cv?.projects
    .filter((pj: ProjectData) => projectsMap.has(pj.name))
    .map((pj: ProjectData) => ({
      ...(projectsMap.get(pj.name) ?? {}),
      ...pj,
    }));

  // full info on ALL projects
  const cvProjectsMap = new Map(
    cvProjectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  );
  const mergedAllProjectData = projectsData?.projects?.items.map(
    (pj: ProjectData) => ({
      ...(cvProjectsMap.get(pj.name) ?? {}),
      ...pj,
    }),
  );

  const findByName = (name: string) => {
    return (
      mergedAllProjectData?.find((pj: ProjectData) => pj.name === name) ?? null
    );
  };

  const error = projectsError || cvProjectsDataError;
  const loading = projectsLoading || cvProjectsDataLoading;
  const pages = projectsData?.projects?.total_pages;

  return {
    findByName,
    projectsMap,
    mergedCVProjectData,
    mergedAllProjectData,
    error,
    loading,
    pages,
  };
}

export default useProjectData;
