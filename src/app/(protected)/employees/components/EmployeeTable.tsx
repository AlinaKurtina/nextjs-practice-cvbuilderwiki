"use client";

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { EmployeeData } from "@/types";
import EmployeeTableRow from "./EmployeeTableRow";
import MyPagination from "./Pagination";

const USERS = gql`
query users($input: SearchPaginationInput) {
  users(params: $input) {
    items {
      profile {
        id
        first_name
        last_name
        avatar
      }
      email
      department {
        name
      }
      position {
        name
      }
    }
    total
    page
    total_pages
  }
}
`;

interface UsersQueryData {
  users: {
    items: EmployeeData[];
  };
}

function EmployeeTable() {
  const { data, loading, error } = useQuery<UsersQueryData>(USERS, {
    variables: {
      input: {
        search: "",
        sort_order: "",
        sort_by: "",
        page: 1,
        limit: 10,
      },
    },
  });

  if (loading) return <Loader />;
  if (error) return <div>Error</div>;

  return (
    <FlexWrapper className="flex-col w-full max-h-[83dvh]">
      <Table className="text-black text-[13px]">
        <TableHeader className="sticky top-0 bg-muted z-2 font-extrabold">
          <TableRow className=" border-(--main-gray)">
            <TableHead></TableHead>
            <TableHead>First Name</TableHead>
            <TableHead>Last Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Position</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data ? data.users.items.map((emp: EmployeeData) => (
            <EmployeeTableRow
              key={emp.profile.id}
              firstName={emp.profile.first_name}
              lastName={emp.profile.last_name}
              email={emp.email}
              department={emp.department?.name}
              position={emp.position?.name}
              avatar={emp.profile.avatar}
            />
          )) : <FlexWrapper className="items-center justify-center w-full h-full">No results</FlexWrapper>}
        </TableBody>
      </Table>
      <MyPagination />
    </FlexWrapper>
  );
}

export default EmployeeTable;
