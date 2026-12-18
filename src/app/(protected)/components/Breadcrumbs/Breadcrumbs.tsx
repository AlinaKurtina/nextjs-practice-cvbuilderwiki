"use client";

import { gql, type TypedDocumentNode } from "@apollo/client";
import { skipToken, useQuery } from "@apollo/client/react";
import { User } from "lucide-react";
import { usePathname } from "next/navigation";
import React from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const GET_USER_NAME_BY_ID: TypedDocumentNode = gql`
query profile($input: ID!) {
  profile(userId: $input) {
    full_name
  }
}
`;

const GET_CV_NAME_BY_ID: TypedDocumentNode = gql`
query cv($input: ID!) {
  cv(cvId: $input) {
    name
  }
}
`;

function Breadcrumbs() {
  const pathname = usePathname();
  const pathArr = pathname.split("/").filter(Boolean);

  const empIndex = pathArr.indexOf("employees");
  const employeeId = empIndex !== -1 ? pathArr[empIndex + 1] : undefined;
  const cvIndex = pathArr.indexOf("cvs");
  const cvId = cvIndex !== -1 ? pathArr[cvIndex + 1] : undefined;

  const { data, loading } = useQuery(
    GET_USER_NAME_BY_ID,
    employeeId
      ? {
          variables: {
            input: employeeId,
          },
        }
      : skipToken,
  );

  const { data: cvData, loading: cvLoading } = useQuery(
    GET_CV_NAME_BY_ID,
    cvId
      ? {
          variables: {
            input: cvId,
          },
        }
      : skipToken,
  );

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {pathArr.map((crumb, i) => {
          const href = `/${pathArr.slice(0, i + 1).join("/")}`;
          const isLast = i === pathArr.length - 1;
          const isEmployeeId = crumb === employeeId;
          const isCvId = crumb === cvId;
          let label = decodeURIComponent(crumb).replace(/-/g, " ");
          if (isEmployeeId) {
            label = loading
              ? "..."
              : (data?.profile?.full_name ?? "Name is not set");
          }
          if (isCvId) {
            label = cvLoading ? "..." : (cvData?.cv.name ?? "Name is not set");
          }
          return (
            <React.Fragment key={crumb}>
              <BreadcrumbItem>
                <BreadcrumbLink
                  className={`${isEmployeeId ? "text-(--main-red)" : "}text-black"} hover:text-(--main-red)`}
                  href={href}
                >
                  <FlexWrapper className="gap-1">
                    {isEmployeeId && <User className="size-5" />}
                    {`${label[0].toUpperCase()}${label.slice(1)}`}
                  </FlexWrapper>
                </BreadcrumbLink>
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default Breadcrumbs;
