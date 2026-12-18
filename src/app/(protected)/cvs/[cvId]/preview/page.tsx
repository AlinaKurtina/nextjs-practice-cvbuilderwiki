"use client";

import { skipToken, useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { useRef } from "react";
import ErrorSpan from "@/components/common/ErrorSpan";
import FlexWrapper from "@/components/common/FlexWrapper";
import Loader from "@/components/common/Loader";
import { GET_FULL_CV_DATA } from "@/gql/queries/cvs/queries";
import CvPersonalData from "./components/CvSections/CvPersonalDataSection";
import CvProjectsData from "./components/CvSections/CvProjectsData";
import CvSkillsTable from "./components/CvSections/CvSkillsTable";

function CvPreviewPage() {
  const { cvId } = useParams<{ cvId: string }>();
  const contentRef = useRef<HTMLDivElement | null>(null);

  const { loading, error } = useQuery(
    GET_FULL_CV_DATA,
    cvId ? { variables: { input: cvId } } : skipToken,
  );

  if (loading) return <Loader />;

  return (
    <FlexWrapper
      ref={contentRef}
      className="flex-col p-5 px-15 gap-10 items-center max-w-280 overflow-y-scroll scrollbar-thin max-h-[80dvh] self-center"
    >
      {error && <ErrorSpan errorMessage={error.message} />}
      <CvPersonalData cvId={cvId} contentRef={contentRef} />
      <CvProjectsData cvId={cvId} />
      <CvSkillsTable cvId={cvId} />
    </FlexWrapper>
  );
}

export default CvPreviewPage;
