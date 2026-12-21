"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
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
  currentPage: number;
}

type PageChangeType = "prev" | "default" | "next";

function MyPagination({ pages = 0, currentPage }: PaginationProps) {
  const allPages: number[] = Array.from({ length: pages }, (_, i) => i + 1);
  const pagesArr: (number | "...")[] = buildPagination(pages, currentPage);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  function handlePageChange(
    type: PageChangeType = "default",
    selectedPage: number = 0,
  ) {
    const params = new URLSearchParams(searchParams.toString());
    let page: number = 0;

    switch (type) {
      case "default":
        page = selectedPage;
        break;
      case "prev":
        page = currentPage > 1 ? currentPage - 1 : currentPage;
        break;
      case "next":
        page = allPages?.length < pages ? currentPage + 1 : currentPage;
        break;
    }

    if (page === currentPage) return;

    params.set("page", String(page));
    router.push(`${pathName}?${params.toString()}`);
  }

  return (
    <Card className="h-fit w-full justify-center items-center border-t border-(--main-gray) pb-0 pt-0.5">
      <Pagination className="gap-5 justify-center">
        <PaginationContent className="gap-3">
          <PaginationPrevious
            className="cursor-pointer pr-1 rounded-full hover:border hover:border-(--main-gray) text-(--main-gray-darker)"
            onClick={() => handlePageChange("prev")}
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
                    onClick={() => handlePageChange("default", page)}
                    isActive={currentPage === page}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}
          <PaginationNext
            className="rounded-full cursor-pointer pl-1 hover:border hover:border-(--main-gray) text-(--main-gray-darker)"
            onClick={() => handlePageChange("next")}
          />
        </PaginationContent>
        {pages && (
          <MySelection
            value={currentPage}
            onValueChange={(value: number) =>
              handlePageChange("default", value)
            }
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
