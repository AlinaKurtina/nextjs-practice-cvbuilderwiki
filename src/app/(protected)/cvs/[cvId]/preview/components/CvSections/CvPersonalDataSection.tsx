"use client";

import { useFragment } from "@apollo/client/react";
import type { RefObject } from "react";
import FlexWrapper from "@/components/common/FlexWrapper";
import { CV_PERSONAL_FIELDS } from "@/gql/fragments/cvFragments";
import useCategoryData from "@/hooks/data/useCategoryData";
import { extractByKey, normalizeSkills } from "@/lib/utils";
import type { idType, LanguageData, ProjectData } from "@/types";
import { parseStringArr } from "../../utils";
import CvExportButton from "../CvExportButton";
import CvHeader from "../CvHeader";
import CvMetadata from "../CvMetadata";
import CvMetadataWrapper from "../CvMetadataWrapper";
import CvSubheader from "../CvSubheader";

interface Props {
  cvId: idType;
  contentRef: RefObject<HTMLDivElement | null>;
}

function CvPersonalData({ cvId, contentRef }: Props) {
  const { data: cv, complete } = useFragment({
    fragment: CV_PERSONAL_FIELDS,
    fragmentName: "CvPersonalFields",
    from: { __typename: "Cv", id: cvId },
  });
  const { categoriesById, loading } = useCategoryData();

  if (!complete || !cv) return null;

  const languagesData =
    cv?.languages?.map((l: LanguageData) => `${l.name} - ${l.proficiency}`) ??
    [];

  const domainsData = [
    ...new Set(cv.projects?.map((p: ProjectData) => p.domain).filter(Boolean)),
  ] as string[];

  const skillsData = cv?.user?.profile?.skills;
  console.log(skillsData, "SKILLS DATA");
  const { categories, skillByCategoryArr } = normalizeSkills(skillsData);

  return (
    <FlexWrapper className="flex-col w-full gap-5">
      <FlexWrapper className="w-full justify-between">
        <FlexWrapper className="flex-col">
          <CvHeader title={cv.user?.profile?.full_name ?? "No name yet"} />
          <CvSubheader title={cv.user?.position?.name ?? "No position yet"} />
        </FlexWrapper>
        <CvExportButton contentRef={contentRef} />
      </FlexWrapper>

      <FlexWrapper className="w-full gap-10">
        <CvMetadataWrapper className="flex-col red-border pr-10 w-70 shrink-0">
          <CvMetadata
            title="Education"
            data={cv.education ?? "No education yet"}
          />
          <CvMetadata
            title="Language proficiency"
            data={
              languagesData.length
                ? parseStringArr(languagesData)
                : "No languages yet"
            }
          />
          <CvMetadata
            title="Domains"
            data={
              domainsData.length ? parseStringArr(domainsData) : "No domain yet"
            }
          />
        </CvMetadataWrapper>

        <CvMetadataWrapper className="flex-col">
          <CvMetadata
            title={cv.name ?? "No title yet"}
            data={cv.description ?? "No description yet"}
          />
          {loading && "Getting skill data..."}
          {categories?.map((cat: number) => (
            <CvMetadata
              key={cat}
              title={categoriesById?.[cat]}
              data={parseStringArr(
                extractByKey(skillByCategoryArr[cat], "name") as string[],
              )}
            />
          ))}
        </CvMetadataWrapper>
      </FlexWrapper>
    </FlexWrapper>
  );
}

export default CvPersonalData;
