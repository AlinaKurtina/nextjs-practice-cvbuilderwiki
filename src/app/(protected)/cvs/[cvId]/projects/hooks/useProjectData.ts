import { gql, type TypedDocumentNode } from "@apollo/client";
import { skipToken, useQuery } from "@apollo/client/react";
import type { idType, ProjectData } from "@/types";

export const GET_ALL_CV_PROJECTS: TypedDocumentNode = gql`
query projects($input: SearchPaginationInput) {
  projects(params: $input) {
    items {
      id
      name
      internal_name
      domain
      start_date
      end_date
      description
      environment
    }
  }
}
`;

export const GET_USER_CV_PROJECTS: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    projects {
      id
      name
      description
      domain
      start_date
      end_date
      environment
      roles
      responsibilities
    }
  }
}
`;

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
  ); // maybe i should've left this as bug eye emoji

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
  };
}

export default useProjectData;
