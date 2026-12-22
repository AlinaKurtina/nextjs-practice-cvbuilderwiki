import type { ProjectData } from "@/types";

function parseStringArr(str: string[]) {
  if (!str || typeof str[0] !== "string") return "Failed to parse.";
  return str.join(", ");
}

function calculateExperience(skill: string, projectData: ProjectData[]) {
  const projectEnvironments = projectData?.reduce<
    Record<string, string | string[] | undefined>
  >((obj, pj) => {
    obj[pj.name] = pj.environment;
    return obj;
  }, {});

  let experience = 0;

  for (const env in projectEnvironments) {
    // we assume that the project we get first is the earliest one... cuz its probably logical due to data storage mechanics hd
    if (projectEnvironments[env]?.includes(skill)) {
      const matchedProject = projectData?.find((pj) => pj.name === env);
      if (!matchedProject) return;
      const startDate = new Date(matchedProject.start_date);
      const currentDate = new Date(Date.now());
      const diff = Number(
        (
          (currentDate.getTime() - startDate.getTime()) /
          (1000 * 60 * 60 * 24 * 365.25)
        ).toFixed(0),
      );
      experience = diff;
      break;
    }
  }

  return experience === 0 ? "No experience." : experience;
}

function calculateLastUsed(skill: string, projectData: ProjectData[]) {
  const projectsIncludeSkill = projectData?.filter((pj: ProjectData) =>
    pj.environment?.includes(skill),
  );
  // we're making similar assumption that projects are sorted based on relevance
  if (projectsIncludeSkill.length === 0) return "Wasn't used.";
  const latestProject = projectsIncludeSkill[projectsIncludeSkill.length - 1];
  const endDate = new Date(latestProject.end_date);
  const lastUsedYear = endDate.getFullYear();

  return lastUsedYear;
}

export { parseStringArr, calculateExperience, calculateLastUsed };
