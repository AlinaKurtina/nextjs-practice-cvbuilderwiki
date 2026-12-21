/** biome-ignore-all lint/suspicious/noExplicitAny: it mirrors the apollo query type definitions */
import MyPagination, {
  type PaginationProps,
} from "@/components/common/Pagination/Pagination";
import { TableBody, TableHead } from "@/components/ui/table";
import type { CvData } from "@/types";
import EmptyTable from "../../../../components/common/Table/EmptyTable";
import SortableTableHead from "../../../../components/common/Table/SortableTableHead";
import {
  MyTable,
  MyTableHeader,
} from "../../../../components/common/Table/Table";
import CvTableRow from "./CvTableRow";

const SORTABLE_COLUMNS = ["Name", "Education"];

interface Props extends PaginationProps {
  data: { [key: string]: any } | undefined;
  sortBy: string;
  profileData: { [key: string]: any } | undefined;
  sortOrder: "asc" | "desc";
}

function CvTable({
  data,
  sortBy,
  profileData,
  sortOrder,
  pages,
  currentPage,
}: Props) {
  return (
    <>
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead
              sortValue={col}
              key={col}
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
      </MyTable>
      <MyPagination pages={pages} currentPage={currentPage} />
    </>
  );
}

export default CvTable;
