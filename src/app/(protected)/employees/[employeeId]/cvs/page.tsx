"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { getCurrentUserId } from "@/lib/utils";
import type { CvData } from "@/types";
import SearchBar from "../../components/Search";
import SortableTableHead from "../../components/SortableTableHead";
import { MyTable, MyTableHeader } from "../../components/Table";
import AddButton from "../components/Dialog/AddButton";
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
        <AddButton item="CV" className="text-(--main-red)" />
      </FlexWrapper>
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead sortValue={col} key={col} />
          ))}
        </MyTableHeader>
        {data?.items.map((cv: CvData) => (
          <CvTableRow
            key={cv.id}
            name={cv.name}
            education={cv.education}
            employee={cv.employee}
            description={cv.description}
          />
        ))}
      </MyTable>
    </FlexWrapper>
  );
}

export default CVPage;
