/** biome-ignore-all lint/suspicious/noDocumentCookie: it's purely for testing! */
import { beforeEach, describe, expect, it } from "vitest";
import {
  catchError,
  extractByKey,
  fileToBase64,
  getCurrentUserId,
  normalizeSkills,
  parseColumn,
} from "@/lib/utils";
import type { SkillData } from "@/types";

describe("Utility Functions", () => {
  describe("catchError", () => {
    const errorMap = {
      ERR_NETWORK: "Network connection failed",
      ERR_AUTH: "Invalid credentials",
    };

    it("returns the mapped message when the error key exists", () => {
      expect(catchError("ERR_NETWORK", errorMap)).toBe(
        "Network connection failed",
      );
    });

    it("falls back to the original errorMessage when not found in map", () => {
      expect(catchError("UNKNOWN_ERROR", errorMap)).toBe("UNKNOWN_ERROR");
    });
  });

  describe("parseColumn", () => {
    it("formats snake_case strings into Title Case with a space", () => {
      expect(parseColumn("first_name")).toBe("First Name");
      expect(parseColumn("user_id")).toBe("User Id");
    });
  });

  describe("fileToBase64", () => {
    it("converts a File object to a base64 data URL", async () => {
      const file = new File(["hello"], "hello.txt", { type: "text/plain" });
      const result = await fileToBase64(file);

      expect(result).toBe("data:text/plain;base64,aGVsbG8=");
    });
  });

  describe("getCurrentUserId", () => {
    beforeEach(() => {
      document.cookie =
        "user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    });

    it("extracts user_id from document.cookie and checks if it matches", () => {
      document.cookie = "user_id=42";

      expect(getCurrentUserId(42)).toEqual({
        currentUserId: 42,
        isCurrentUser: true,
      });

      expect(getCurrentUserId(99)).toEqual({
        currentUserId: 42,
        isCurrentUser: false,
      });
    });

    it("returns NaN and false when user_id cookie is missing", () => {
      expect(getCurrentUserId(42)).toEqual({
        currentUserId: NaN,
        isCurrentUser: false,
      });
    });
  });

  describe("extractByKey", () => {
    it("extracts values for a given key from an array of objects", () => {
      const items = [
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ];
      expect(extractByKey(items, "name")).toEqual(["Alice", "Bob"]);
    });

    it("returns undefined for empty arrays", () => {
      expect(extractByKey([], "name")).toBeUndefined();
    });
  });

  describe("normalizeSkills", () => {
    it("groups skills by categoryId and returns unique categories", () => {
      const mockSkills: SkillData[] = [
        { name: "React", categoryId: 10, mastery: "Proficient" },
        { name: "TypeScript", categoryId: 10, mastery: "Proficient" },
        { name: "Node.js", categoryId: 20, mastery: "Proficient" },
      ];

      expect(normalizeSkills(mockSkills)).toEqual({
        categories: [10, 20],
        skillByCategoryArr: {
          10: [
            { name: "React", categoryId: 10, mastery: "Proficient" },
            { name: "TypeScript", categoryId: 10, mastery: "Proficient" },
          ],
          20: [{ name: "Node.js", categoryId: 20, mastery: "Proficient" }],
        },
      });
    });

    it("handles empty input gracefully", () => {
      expect(normalizeSkills([])).toEqual({
        categories: [],
        skillByCategoryArr: {},
      });
    });
  });
});
