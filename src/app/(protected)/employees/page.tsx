export const instant = false;

import { Suspense } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { USERS } from "@/gql/queries/employees/queries";
import { query } from "@/lib/ApolloClient";
import type { EmployeeData } from "@/types";
import SearchBar from "../../../components/common/Search";
import EmployeeTable from "./components/EmployeeTable";

export interface UsersQueryData {
  users: {
    items: EmployeeData[];
    total_pages: number;
  };
}
export interface UsersQueryVariables {
  input: {
    search?: string;
    sort_order?: string;
    sort_by?: string;
    page: number;
    limit: number;
  };
}

interface SearchSortProps {
  search: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  page: number;
}

interface PageProps {
  searchParams: Promise<SearchSortProps>;
}

const SORTABLE_COLUMNS = [
  "first_name",
  "last_name",
  "Email",
  "Department",
  "Position",
];

async function EmployeesPageSuspended({
  search,
  sortBy,
  sortOrder,
  page,
}: SearchSortProps) {
  const { data, error } = await query({
    query: USERS,
    variables: {
      input: {
        search: search,
        sort_order: sortOrder,
        sort_by: sortBy,
        page: page,
        limit: 10,
      },
    },
  });

  return (
    <>
      {error && <ErrorSpan errorMessage={error.message} />}
      <EmployeeTable
        data={data}
        cols={SORTABLE_COLUMNS}
        orderValue={sortOrder}
        sortBy={sortBy}
        pages={data?.users.total_pages}
        currentPage={page}
        error={error}
      />
    </>
  );
}

async function EmployeesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const sortBy = params.sortBy ?? "";
  const sortOrder = params.sortOrder === "desc" ? "desc" : "asc";
  const currentPage = Number(params.page) || 1;

  return (
    <FlexWrapper className="w-full flex-col gap-5">
      <Suspense fallback={null}>
        <SearchBar placeholder="Search" searchValue={search} />
      </Suspense>
      <Suspense fallback={<Loader />}>
        <EmployeesPageSuspended
          search={search}
          sortBy={sortBy}
          sortOrder={sortOrder}
          page={currentPage}
        />
      </Suspense>
    </FlexWrapper>
  );
}

export default EmployeesPage;
