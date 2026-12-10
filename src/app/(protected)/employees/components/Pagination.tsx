import type { Dispatch, SetStateAction } from "react";
import Card from "@/components/common/Card";
import MySelection from "@/components/common/Selection";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export interface PaginationProps {
  pages: number | undefined;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  currentPage: number;
}

function MyPagination({ pages, setCurrentPage, currentPage }: PaginationProps) {
  const pagesArr: number[] = pages
    ? Array.from({ length: pages }).map((_, i) => i + 1)
    : [];

  return (
    <Card className="h-fit w-full justify-center items-center border-t border-(--main-gray) pb-0 pt-0.5">
      <Pagination className="gap-5 justify-center">
        <PaginationContent className="gap-3">
          <PaginationPrevious
            className="cursor-pointer pr-1 rounded-full hover:border hover:border-(--main-gray) text-(--main-gray-darker)"
            onClick={() =>
              setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev))
            }
          />
          {pages &&
            pagesArr.map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  className="rounded-full hover:border hover:border-(--main-gray)"
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
          <PaginationNext
            className="rounded-full cursor-pointer pl-1 hover:border hover:border-(--main-gray) text-(--main-gray-darker)"
            onClick={() =>
              setCurrentPage((prev) =>
                prev < pagesArr.length ? prev + 1 : prev,
              )
            }
          />
        </PaginationContent>
        {pages && (
          <MySelection
            value={currentPage}
            onValueChange={(value) => setCurrentPage(value)}
            selectionItems={pagesArr}
            className="h-9! w-16"
            placeholder=""
          />
        )}
      </Pagination>
    </Card>
  );
}

export default MyPagination;
