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

  const { data, loading, error } = useQuery(USERS, {
    variables: {
      input: {
        search: searchQuery,
        sort_order: "",
        sort_by: "",
        page: 1,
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
      <EmployeeTable data={data} loading={loading} error={error} />
    </FlexWrapper>
  );
}

export default EmployeesPage;
