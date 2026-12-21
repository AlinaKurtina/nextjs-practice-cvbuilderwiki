import MyPagination, {
  type PaginationProps,
} from "@/components/common/Pagination/Pagination";
import EmptyTable from "@/components/common/Table/EmptyTable";
import SortableTableHead from "@/components/common/Table/SortableTableHead";
import { MyTable, MyTableHeader } from "@/components/common/Table/Table";
import { TableBody, TableHead } from "@/components/ui/table";
import type { ProjectData } from "@/types";
import CvProjectTableRow from "./CvProjectTableRow";

const SORTABLE_COLUMNS = ["Name", "Domain"];

interface Props extends PaginationProps {
  mergedCVProjectData: ProjectData[];
  sortBy: string;
  sortOrder: "asc" | "desc";
}

function CvProjectsTable({
  sortOrder,
  sortBy,
  mergedCVProjectData,
  pages,
  currentPage,
}: Props) {
  return (
    <>
      <MyTable>
        <MyTableHeader>
          {SORTABLE_COLUMNS.map((col) => (
            <SortableTableHead
              key={col}
              sortValue={col}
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
      <MyPagination pages={pages} currentPage={currentPage} />
    </>
  );
}

export default CvProjectsTable;
