import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  calculateExperience,
  calculateLastUsed,
  parseStringArr,
} from "@/app/(protected)/cvs/[cvId]/preview/utils";
import type { ProjectData } from "@/types";

describe("Project Utilities", () => {
  describe("parseStringArr", () => {
    it("joins an array of strings with a comma and space", () => {
      expect(parseStringArr(["React", "TypeScript", "Vite"])).toBe(
        "React, TypeScript, Vite",
      );
    });

    it("returns 'Failed to parse.' for empty or invalid inputs", () => {
      expect(parseStringArr([])).toBe("Failed to parse.");
      expect(parseStringArr(undefined as unknown as string[])).toBe(
        "Failed to parse.",
      );
      expect(parseStringArr([123] as unknown as string[])).toBe(
        "Failed to parse.",
      );
    });
  });

  describe("calculateExperience", () => {
    const mockProjects = [
      {
        name: "Alpha",
        environment: ["React", "Node.js"],
        start_date: "2020-01-01",
        end_date: "2022-01-01",
      },
      {
        name: "Beta",
        environment: ["React", "GraphQL"],
        start_date: "2023-01-01",
        end_date: "2025-01-01",
      },
    ] as unknown as ProjectData[];

    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("calculates years of experience from the last matching project in the loop", () => {
      expect(calculateExperience("GraphQL", mockProjects)).toBe(3);

      expect(calculateExperience("React", mockProjects)).toBe(6);
    });

    it("returns 'No experience.' when the skill is not found or diff rounds to 0", () => {
      expect(calculateExperience("Python", mockProjects)).toBe(
        "No experience.",
      );
      expect(calculateExperience("React", [])).toBe("No experience.");
    });
  });

  describe("calculateLastUsed", () => {
    const mockProjects = [
      {
        name: "Alpha",
        environment: ["React", "Vue"],
        start_date: "2020-01-01",
        end_date: "2021-06-15",
      },
      {
        name: "Beta",
        environment: ["React", "TypeScript"],
        start_date: "2022-01-01",
        end_date: "2024-08-20",
      },
    ] as unknown as ProjectData[];

    it("returns the end year of the last project that included the skill", () => {
      expect(calculateLastUsed("React", mockProjects)).toBe(2024);
      expect(calculateLastUsed("Vue", mockProjects)).toBe(2021);
    });

    it("returns 'Wasn't used.' when no project includes the skill", () => {
      expect(calculateLastUsed("Angular", mockProjects)).toBe("Wasn't used.");
      expect(calculateLastUsed("React", [])).toBe("Wasn't used.");
    });
  });
});
