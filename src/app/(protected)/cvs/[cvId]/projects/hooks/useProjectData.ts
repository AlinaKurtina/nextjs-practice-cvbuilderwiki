import { skipToken, useQuery } from "@apollo/client/react";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import type { idType, ProjectData } from "@/types";
import { normalizeProjectData } from "../utils";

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

  const { projectsMap, mergedAllProjectData, mergedCVProjectData, pages } =
    normalizeProjectData(projectsData, cvProjectsData);

  const findByName = (name: string) => {
    return (
      mergedAllProjectData?.find((pj: ProjectData) => pj.name === name) ?? null
    );
  };

  const error = projectsError || cvProjectsDataError;
  const loading = projectsLoading || cvProjectsDataLoading;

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
