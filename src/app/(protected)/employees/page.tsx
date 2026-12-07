"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { useDelaySearch } from "@/hooks/helpers/useDelaySearch";
import type { EmployeeData } from "@/types";
import EmployeeTable from "./components/EmployeeTable";
import SearchBar from "./components/Search";

export interface UsersQueryData {
  users: {
    items: EmployeeData[];
    total_pages: number;
  };
}
interface UsersQueryVariables {
  input: {
    search?: string;
    sort_order?: string;
    sort_by?: string;
    page: number;
    limit: number;
  };
}

const SORTABLE_COLUMNS = ["first_name", "last_name", "Email", "Department", "Position"];

const USERS: TypedDocumentNode<UsersQueryData, UsersQueryVariables> = gql`
query users($input: SearchPaginationInput) {
  users(params: $input) {
    items {
      profile {
        id
        first_name
        last_name
        avatar
      }
      email
      department {
        name
      }
      position {
        name
      }
    }
    total
    page
    total_pages
  }
}
`;

function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleInput, setVisibleInput] = useState("");
  const { handleSearch } = useDelaySearch({ setSearchQuery, delay: 500 });
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data, loading, error } = useQuery(USERS, {
    variables: {
      input: {
        search: searchQuery,
        sort_order: sortOrder,
        sort_by: sortBy,
        page: currentPage,
        limit: 10,
      },
    },
  });

  return (
    <FlexWrapper className="w-full flex-col gap-5">
      <SearchBar
        placeholder="Search"
        onSearch={(e) => {
          setVisibleInput(e.currentTarget.value);
          handleSearch(e);
        }}
        searchValue={visibleInput}
      />
      <EmployeeTable
        data={data}
        loading={loading}
        error={error}
        cols={SORTABLE_COLUMNS}
        setSortBy={setSortBy}
        setSortOrder={setSortOrder}
        orderValue={sortOrder}
        sortBy={sortBy}
        pages={data?.users.total_pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </FlexWrapper>
  );
}

export default EmployeesPage;
