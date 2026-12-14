"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import SearchBar from "@/app/(protected)/employees/components/Search";
import SortableTableHead from "@/app/(protected)/employees/components/SortableTableHead";
import {
  MyTable,
  MyTableHeader,
} from "@/app/(protected)/employees/components/Table";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { TableBody } from "@/components/ui/table";
import type { ProjectData } from "@/types";
import AddCvProjectTrigger from "./components/AddCvProjectTrigger";
import CvProjectTableRow from "./components/CvProjectTableRow";
import { extractByKey } from "@/lib/utils";

const SORTABLE_COLUMNS = ["Name", "Domain", "Start Date", "End Date"];

const GET_ALL_CV_PROJECTS: TypedDocumentNode = gql`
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

const GET_USER_CV_PROJECTS: TypedDocumentNode = gql`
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

function CvProjectsPage() {
  const params = useParams();
  const { data, loading, error } = useQuery(GET_ALL_CV_PROJECTS, {
    variables: {
      input: {
        search: "",
        sort_order: "",
        sort_by: "",
        page: 1,
        limit: 100,
      },
    },
  });
  const {
    data: additionalData,
    loading: additionalDataLoading,
    error: additionalDataError,
  } = useQuery(GET_USER_CV_PROJECTS, {
    variables: {
      input: params.cvId,
    },
  });
  const isLoading = loading || additionalDataLoading;

  if (isLoading) return <Loader />;

  const projectsMap = new Map(
    data?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  );
  const mergedProjectData = additionalData?.cv?.projects.map(
    (pj: ProjectData) => ({
      ...pj,
      ...(projectsMap.get(pj.name) ?? {}),
    }),
  );

  return (
    <FlexWrapper className="flex-col">
      <FlexWrapper className="w-full justify-between pr-15">
        <SearchBar placeholder="Search" />
        <AddCvProjectTrigger projects={data?.projects.items} />
      </FlexWrapper>
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead
              key={col}
              sortValue={col}
              setSortBy={""}
              setSortOrder={""}
            />
          ))}
        </MyTableHeader>
        <TableBody>
          {mergedProjectData?.map((pj: ProjectData) => (
            <CvProjectTableRow
              key={pj.id}
              id={pj.id}
              name={pj.name}
              domain={pj.domain}
              start_date={pj.start_date}
              end_date={pj.end_date}
              description={pj.description}
              responsibilities={pj.responsibilities}
            />
          ))}
        </TableBody>
      </MyTable>
    </FlexWrapper>
  );
}

export default CvProjectsPage;
