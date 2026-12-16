"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { TableBody, TableHead } from "@/components/ui/table";
import { USER_DETAILS_QUERY } from "@/gql/queries/employees/queries";
import { useDelaySearch } from "@/hooks/helpers/useDelaySearch";
import { getCurrentUserId } from "@/lib/utils";
import type { CvData } from "@/types";
import EmptyTable from "../employees/components/EmptyTable";
import SearchBar from "../employees/components/Search";
import SortableTableHead from "../employees/components/SortableTableHead";
import { MyTable, MyTableHeader } from "../employees/components/Table";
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

const SORTABLE_COLUMNS = ["Name", "Education"];

function CVPage() {
  const { currentUserId } = getCurrentUserId();
  const { data: profileData } = useQuery(USER_DETAILS_QUERY, {
    variables: {
      input: currentUserId,
    },
  });
  const [searchValue, setSearchValue] = useState("");
  const [visibleInput, setVisibleInput] = useState(""); // FIXME: I DON'T LIKE THIS SOLUTION. CHANGE IT LATER!!!!!
  const { handleSearch } = useDelaySearch({
    setSearchQuery: setSearchValue,
    delay: 200,
  });
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortBy, setSortBy] = useState("");
  const { data, loading, error } = useQuery(GET_USER_CVS, {
    variables: {
      id: currentUserId,
      input: {
        search: searchValue,
        sort_order: sortOrder,
        sort_by: sortBy,
        page: 1,
        limit: 100,
      },
    },
  });

  if (loading) return <Loader />;

  return (
    <FlexWrapper className="p-7 px-15 flex-col gap-8">
      <FlexWrapper className="w-full justify-between">
        <SearchBar
          placeholder="Search"
          searchValue={visibleInput}
          onSearch={(e) => {
            setVisibleInput(e.currentTarget.value);
            handleSearch(e);
          }}
        />
        <CreateCvTrigger />
      </FlexWrapper>
      {error && <ErrorSpan errorMessage={error.message} />}
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead
              sortValue={col}
              key={col}
              setSortBy={setSortBy}
              setSortOrder={setSortOrder}
              orderValue={sortOrder}
              isVisible={sortBy === col}
            />
          ))}
          <TableHead>Employee</TableHead>
          <TableHead></TableHead>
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
                id={cv.id}
              />
            ))
          ) : (
            <EmptyTable />
          )}
        </TableBody>
        {/*   FIXME: пагинацию вынести из таблицы */}
      </MyTable>
    </FlexWrapper>
  );
}

export default CVPage;
