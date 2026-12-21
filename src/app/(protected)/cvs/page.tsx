"use client";

import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import MyPagination from "@/components/common/Pagination/Pagination";
import { GET_USER_CVS } from "@/gql/queries/cvs/queries";
import { USER_DETAILS_QUERY } from "@/gql/queries/employees/queries";
import { useDelaySearch } from "@/hooks/helpers/useDelaySearch";
import { getCurrentUserId } from "@/lib/utils";
import SearchBar from "../../../components/common/Search";
import CreateCvTrigger from "./components/CreateCvTrigger";
import CvTable from "./components/CvTable";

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
  const [currentPage, setCurrentPage] = useState(1);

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
      <CvTable
        data={data}
        profileData={profileData}
        setSortBy={setSortBy}
        setSortOrder={setSortOrder}
        sortBy={sortBy}
        sortOrder={sortOrder}
      />
      <MyPagination
        pages={data?.cvsByUserId.total_pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </FlexWrapper>
  );
}

export default CVPage;
