export const instant = false;

import { Suspense } from "react";
import { getServerUserId } from "@/app/actions/auth";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { USER_EMAIL } from "@/gql/fragments/userDataFragments";
import { GET_USER_CVS } from "@/gql/queries/cvs/queries";
import { query } from "@/lib/ApolloClient";
import type { SearchSortProps, TablePageProps } from "@/types";
import SearchBar from "../../../components/common/Search";
import CreateCvTrigger from "./components/CreateCvTrigger";
import CvTable from "./components/CvTable";

async function CvPageSuspended({
  search,
  sortBy,
  sortOrder,
  page,
}: SearchSortProps) {
  const currentUserId = await getServerUserId();
  console.log(currentUserId);
  const { data: profileData } = await query({
    query: USER_EMAIL,
    variables: {
      input: currentUserId,
    },
  });
  const { data, error } = await query({
    query: GET_USER_CVS,
    variables: {
      id: currentUserId,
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
      <CvTable
        data={data}
        profileData={profileData}
        sortBy={sortBy}
        sortOrder={sortOrder}
        pages={data?.cvsByUserId.total_pages}
        currentPage={page}
      />
    </>
  );
}

async function CVPage({ searchParams }: TablePageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const page = Number(params.page) || 1;
  const sortBy = params.sortBy ?? "";
  const sortOrder = params.sortOrder === "desc" ? "desc" : "asc";

  return (
    <FlexWrapper className="p-7 px-15 flex-col gap-8">
      <Suspense>
        <FlexWrapper className="w-full justify-between">
          <SearchBar placeholder="Search" searchValue={search} />
          <CreateCvTrigger />
        </FlexWrapper>
      </Suspense>
      <Suspense fallback={<Loader />}>
        <CvPageSuspended
          search={search}
          page={page}
          sortBy={sortBy}
          sortOrder={sortOrder}
        />
      </Suspense>
    </FlexWrapper>
  );
}

export default CVPage;
