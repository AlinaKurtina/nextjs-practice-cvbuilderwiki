"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { TableBody } from "@/components/ui/table";
import { getCurrentUserId } from "@/lib/utils";
import type { CvData } from "@/types";
import EmptyTable from "../../components/EmptyTable";
import SearchBar from "../../components/Search";
import SortableTableHead from "../../components/SortableTableHead";
import { MyTable, MyTableHeader } from "../../components/Table";
import { USER_DETAILS_QUERY } from "../profile/page";
import CreateCvTrigger from "./components/CreateCvTrigger";
import CvTableRow from "./components/CvTableRow";

const GET_USER_CVS: TypedDocumentNode = gql`
query cvsByUserId($id: ID!, $input: SearchPaginationInput!) {
  cvsByUserId(userId: $id, params: $input) {
    items {
      id
      name
      education
      description
    }
  }
}
`;

const SORTABLE_COLUMNS = ["Name", "Education", "Employee"];

function CVPage() {
  const { currentUserId } = getCurrentUserId();
  const { data: profileData } = useQuery(USER_DETAILS_QUERY, {
    variables: {
      input: currentUserId,
    },
  });
  const { data, loading, error } = useQuery(GET_USER_CVS, {
    variables: {
      id: currentUserId,
      input: {
        search: "",
        sort_order: "",
        sort_by: "",
        page: 1,
        limit: 100,
      },
    },
  });

  return (
    <FlexWrapper className="p-7 px-15 flex-col gap-8">
      <FlexWrapper className="w-full justify-between">
        <SearchBar placeholder="Search" />
        <CreateCvTrigger />
      </FlexWrapper>
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead sortValue={col} key={col} />
          ))}
        </MyTableHeader>
        <TableBody>
          {data?.cvsByUserId.items.length !== 0 ? (
            data?.cvsByUserId.items.map((cv: CvData) => (
              <CvTableRow
                key={cv.id}
                name={cv.name}
                education={cv.education}
                employee={profileData?.user.email}
                description={cv.description}
              />
            ))
          ) : (
            <EmptyTable />
          )}
        </TableBody>
      </MyTable>
    </FlexWrapper>
  );
}

export default CVPage;
