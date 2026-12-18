import type { Dispatch, SetStateAction } from "react";
import Card from "@/components/common/Card";
import MySelection from "@/components/common/Selection";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { buildPagination } from "./utils";

export interface PaginationProps {
  pages: number | undefined;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  currentPage: number;
}

function MyPagination({
  pages = 0,
  setCurrentPage,
  currentPage,
}: PaginationProps) {
  const allPages: number[] = Array.from({ length: pages }, (_, i) => i + 1);
  const pagesArr: (number | "...")[] = buildPagination(pages, currentPage);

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
            pagesArr.map((page, i) =>
              page === "..." ? (
                <PaginationItem
                  key={`ellipsis-${
                    // biome-ignore lint/suspicious/noArrayIndexKey: i swear these are safe, biome
                    i
                  }`}
                >
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={page}>
                  <PaginationLink
                    className="cursor-pointer rounded-full hover:border hover:border-(--main-gray)"
                    onClick={() => setCurrentPage(page)}
                    isActive={currentPage === page}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
          <PaginationNext
            className="rounded-full cursor-pointer pl-1 hover:border hover:border-(--main-gray) text-(--main-gray-darker)"
            onClick={() =>
              setCurrentPage((prev) =>
                prev < allPages?.length ? prev + 1 : prev,
              )
            }
          />
        </PaginationContent>
        {pages && (
          <MySelection
            value={currentPage}
            onValueChange={(value: string | number | null) => {
              if (value !== null) {
                setCurrentPage(Number(value));
              }
            }}
            selectionItems={allPages}
            className="h-9! w-16"
            placeholder=""
          />
        )}
      </Pagination>
    </Card>
  );
}

export default MyPagination;
