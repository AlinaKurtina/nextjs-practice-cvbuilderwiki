import type { ProjectData } from "@/types";

function normalizeResps(resps: FormDataEntryValue | null) {
  if (!resps) return;
  return String(resps)
    .split(",")
    .map((resp: string) => resp.trim());
}

function normalizeProjectData(
  projectsData: NoInfer<
    | {
        // biome-ignore lint/suspicious/noExplicitAny: it mirrors Apollo-Client-assigned type
        [key: string]: any;
      }
    | undefined
  >,
  cvProjectsData: NoInfer<
    | {
        // biome-ignore lint/suspicious/noExplicitAny: it mirrors Apollo-Client-assigned type
        [key: string]: any;
      }
    | undefined
  >,
) {
  const projectsMap = new Map(
    projectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  );

  // full info only on projects ALREADY in CV
  const mergedCVProjectData = cvProjectsData?.cv?.projects
    .filter((pj: ProjectData) => projectsMap.has(pj.name))
    .map((pj: ProjectData) => ({
      ...(projectsMap.get(pj.name) ?? {}),
      ...pj,
    }));

  // full info on ALL projects
  const cvProjectsMap = new Map(
    cvProjectsData?.projects?.items.map((pj: ProjectData) => [pj.name, pj]),
  );
  const mergedAllProjectData = projectsData?.projects?.items.map(
    (pj: ProjectData) => ({
      ...(cvProjectsMap.get(pj.name) ?? {}),
      ...pj,
    }),
  );

  const pages = projectsData?.projects?.total_pages;

  return { projectsMap, mergedCVProjectData, mergedAllProjectData, pages };
}

export { normalizeResps, normalizeProjectData };
