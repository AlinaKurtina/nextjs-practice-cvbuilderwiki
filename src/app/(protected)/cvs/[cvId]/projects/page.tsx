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

const SORTABLE_COLUMNS = ["Name", "Domain", "Start Date", "End Date"];

// const GET_ALL_CV_PROJECTS: TypedDocumentNode = gql`
// query projects($input: SearchPaginationInput) {
//   projects(params: $input) {
//     items {
//       id
//       name
//       internal_name
//       domain
//       start_date
//       end_date
//       description
//       environment
//     }
//   }
// }
// `;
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
  const { data, loading, error } = useQuery(GET_USER_CV_PROJECTS, {
    variables: {
      input: params.cvId,
    },
  });

  if (loading) return <Loader />;

  const projectData = data?.cv?.projects;

  return (
    <FlexWrapper className="flex-col">
      <FlexWrapper>
        <SearchBar placeholder="Search" />
        <AddCvProjectTrigger />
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
          {projectData?.map((pj: ProjectData) => (
            <CvProjectTableRow
              key={pj.id}
              name={pj.name}
              domain={pj.domain}
              startDate={pj.start_date}
              endDate={pj.end_date}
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
