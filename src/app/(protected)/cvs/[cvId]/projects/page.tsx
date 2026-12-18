"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import EmptyTable from "@/app/(protected)/employees/components/EmptyTable";
import SearchBar from "@/app/(protected)/employees/components/Search";
import SortableTableHead from "@/app/(protected)/employees/components/SortableTableHead";
import {
  MyTable,
  MyTableHeader,
} from "@/app/(protected)/employees/components/Table";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import MyPagination from "@/components/common/Pagination/Pagination";
import { TableBody, TableHead } from "@/components/ui/table";
import { useDelaySearch } from "@/hooks/helpers/useDelaySearch";
import type { idType, ProjectData } from "@/types";
import AddCvProjectTrigger from "./components/AddCvProjectTrigger";
import CvProjectTableRow from "./components/CvProjectTableRow";
import useProjectData from "./hooks/useProjectData";

const SORTABLE_COLUMNS = ["Name", "Domain"];

function CvProjectsPage() {
  const params = useParams();
  const [searchValue, setSearchValue] = useState("");
  const [visibleInput, setVisibleInput] = useState(""); // FIXME: I DON'T LIKE THIS SOLUTION. CHANGE IT LATER!!!!!
  const { handleSearch } = useDelaySearch({
    setSearchQuery: setSearchValue,
    delay: 200,
  });
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [sortBy, setSortBy] = useState("");
  const { mergedCVProjectData, mergedAllProjectData, loading, pages } =
    useProjectData(
      {
        search: searchValue,
        sort_order: sortOrder,
        sort_by: sortBy,
        page: 1,
        limit: 100,
      },
      params.cvId as idType,
    );
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <>
      {loading && <Loader />}
      <FlexWrapper className="flex-col">
        <FlexWrapper className="w-full justify-between pr-15 mb-1">
          <SearchBar
            placeholder="Search"
            searchValue={visibleInput}
            onSearch={(e) => {
              setVisibleInput(e.currentTarget.value);
              handleSearch(e);
            }}
          />
          <AddCvProjectTrigger projects={mergedAllProjectData} />
        </FlexWrapper>
        <MyTable>
          <MyTableHeader>
            {SORTABLE_COLUMNS.map((col) => (
              <SortableTableHead
                key={col}
                sortValue={col}
                setSortBy={setSortBy}
                setSortOrder={setSortOrder}
                orderValue={sortOrder}
                isVisible={sortBy === col}
              />
            ))}
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
          </MyTableHeader>
          <TableBody>
            {mergedCVProjectData?.length !== 0 ? (
              mergedCVProjectData?.map((pj: ProjectData) => (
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
              ))
            ) : (
              <EmptyTable />
            )}
          </TableBody>
        </MyTable>
        <MyPagination
          pages={pages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </FlexWrapper>
    </>
  );
}

export default CvProjectsPage;
