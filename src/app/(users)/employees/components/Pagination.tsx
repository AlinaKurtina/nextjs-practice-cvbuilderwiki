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

function MyPagination() {
  return (
    <Card className="h-fit w-full justify-center items-center border-t border-(--main-gray) pb-0 pt-0.5">
      <Pagination className="gap-5 justify-center">
        <PaginationContent className="gap-3">
          <PaginationPrevious className="cursor-pointer pr-1 rounded-full hover:border hover:border-(--main-gray) text-(--main-gray-darker)" />
          <PaginationItem>
            <PaginationLink className="rounded-full hover:border hover:border-(--main-gray)">
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationNext className="rounded-full cursor-pointer pl-1 hover:border hover:border-(--main-gray) text-(--main-gray-darker)" />
        </PaginationContent>
        <MySelection placeholder="2" />
      </Pagination>
    </Card>
  );
}

export default MyPagination;
