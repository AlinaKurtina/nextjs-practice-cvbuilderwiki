import { describe, expect, it } from "vitest";
import {
  normalizeProjectData,
  normalizeResps,
} from "@/app/(protected)/cvs/[cvId]/projects/utils";

describe("CV Project Utilities", () => {
  describe("normalizeResps", () => {
    it("splits a comma-separated string and trims whitespace", () => {
      expect(normalizeResps("Built UI, Wrote tests , Deployed app")).toEqual([
        "Built UI",
        "Wrote tests",
        "Deployed app",
      ]);
    });

    it("returns undefined for null or empty string", () => {
      expect(normalizeResps(null)).toBeUndefined();
      expect(normalizeResps("")).toBeUndefined();
    });

    it("converts a File FormDataEntryValue to a string before splitting", () => {
      const file = new File(["content"], "resume.pdf");
      expect(normalizeResps(file)).toEqual(["[object File]"]);
    });
  });

  describe("normalizeProjectData", () => {
    const mockProjectsData = {
      projects: {
        total_pages: 3,
        items: [
          {
            id: "1",
            name: "Alpha",
            description: "Global description",
            environment: ["React"],
          },
          {
            id: "2",
            name: "Beta",
            description: "Beta global description",
            environment: ["Node.js"],
          },
        ],
      },
    };

    const mockCvProjectsData = {
      cv: {
        projects: [
          {
            name: "Alpha",
            description: "Custom CV description",
            role: "Lead Dev",
          },
          {
            name: "UnknownProject",
            role: "Developer",
          },
        ],
      },
      projects: {
        items: [
          {
            name: "Beta",
            cvSpecificFlag: true,
          },
        ],
      },
    };

    it("merges CV projects with global project data and filters out unmatched projects", () => {
      const result = normalizeProjectData(mockProjectsData, mockCvProjectsData);

      expect(result.pages).toBe(3);

      expect(result.projectsMap.size).toBe(2);
      expect(result.projectsMap.get("Alpha")).toEqual(
        mockProjectsData.projects.items[0],
      );

      expect(result.mergedCVProjectData).toEqual([
        {
          id: "1",
          name: "Alpha",
          description: "Custom CV description",
          environment: ["React"],
          role: "Lead Dev",
        },
      ]);

      expect(result.mergedAllProjectData).toEqual([
        {
          id: "1",
          name: "Alpha",
          description: "Global description",
          environment: ["React"],
        },
        {
          id: "2",
          name: "Beta",
          description: "Beta global description",
          environment: ["Node.js"],
          cvSpecificFlag: true,
        },
      ]);
    });

    it("handles undefined inputs safely without throwing", () => {
      const result = normalizeProjectData(undefined, undefined);

      expect(result.projectsMap.size).toBe(0);
      expect(result.mergedCVProjectData).toBeUndefined();
      expect(result.mergedAllProjectData).toBeUndefined();
      expect(result.pages).toBeUndefined();
    });
  });
});
