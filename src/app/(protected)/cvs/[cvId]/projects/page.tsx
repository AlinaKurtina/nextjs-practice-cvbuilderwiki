export const instant = false;

import { Suspense } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import SearchBar from "@/components/common/Search";
import {
  GET_ALL_CV_PROJECTS,
  GET_USER_CV_PROJECTS,
} from "@/gql/queries/cvs/queries";
import { query } from "@/lib/ApolloClient";
import type {
  idType,
  ProjectData,
  SearchSortProps,
  TablePageProps,
} from "@/types";
import AddCvProjectTrigger from "./components/AddCvProjectTrigger";
import CvProjectsTable from "./components/CvProjectsTable";
import { normalizeProjectData } from "./utils";

interface Props extends SearchSortProps {
  cvId: idType;
}

async function CvPageSuspended({
  search,
  page,
  sortBy,
  sortOrder,
  cvId,
}: Props) {
  const { data: projectsData, error } = await query({
    query: GET_ALL_CV_PROJECTS,
    variables: {
      input: {
        search: search,
        sort_order: sortOrder,
        sort_by: sortBy,
        page: page,
        limit: 100,
      },
    },
  });

  const { data: cvProjectsData } = await query({
    query: GET_USER_CV_PROJECTS,
    variables: {
      input: cvId,
    },
  });

  // const projectsMap = new Map(
  //   projectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  // );

  // full info only on projects ALREADY in CV
  // const mergedCVProjectData = cvProjectsData?.cv?.projects
  //   .filter((pj: ProjectData) => projectsMap.has(pj.name))
  //   .map((pj: ProjectData) => ({
  //     ...(projectsMap.get(pj.name) ?? {}),
  //     ...pj,
  //   }));

  // // full info on ALL projects
  // const cvProjectsMap = new Map(
  //   cvProjectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  // );
  // const mergedAllProjectData = projectsData?.projects?.items.map(
  //   (pj: ProjectData) => ({
  //     ...(cvProjectsMap.get(pj.name) ?? {}),
  //     ...pj,
  //   }),
  // );

  // const pages = projectsData?.projects?.total_pages;

  const { mergedCVProjectData, mergedAllProjectData, pages } =
    normalizeProjectData(projectsData, cvProjectsData);

  return (
    <>
      <FlexWrapper className="w-full justify-between pr-15 mb-1">
        <SearchBar placeholder="Search" searchValue={search} />
        <AddCvProjectTrigger projects={mergedAllProjectData} />
      </FlexWrapper>
      {error && <ErrorSpan errorMessage={error.message} />}
      <CvProjectsTable
        sortOrder={sortOrder}
        currentPage={page}
        sortBy={sortBy}
        pages={pages}
        mergedCVProjectData={mergedCVProjectData}
      />
    </>
  );
}

interface CvTableProps extends TablePageProps {
  params: Promise<{ cvId: idType }>;
}

async function CvProjectsPage({ searchParams, params }: CvTableProps) {
  const [paramsOfSearch, { cvId }] = await Promise.all([searchParams, params]);

  const page = Number(paramsOfSearch.page) || 1;
  const sortBy = paramsOfSearch.sortBy ?? "";
  const sortOrder = paramsOfSearch.sortOrder ?? "";
  const search = paramsOfSearch.search ?? "";

  return (
    <FlexWrapper className="flex-col">
      <Suspense fallback={<Loader />}>
        <CvPageSuspended
          search={search}
          cvId={cvId ?? ""}
          page={page}
          sortBy={sortBy}
          sortOrder={sortOrder}
        />
      </Suspense>
    </FlexWrapper>
  );
}

export default CvProjectsPage;
