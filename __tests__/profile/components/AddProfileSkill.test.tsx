import { gql } from "@apollo/client";
import { MockedProvider } from "@apollo/client/testing/react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { GraphQLError } from "graphql";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AddProfileSkill from "@/app/(protected)/employees/[employeeId]/skills/components/AddProfileSkill";
import { GET_ALL_SKILLS } from "@/app/(protected)/employees/[employeeId]/skills/hooks/useSkillData";
import { GET_USER_SKILLS } from "@/app/(protected)/employees/[employeeId]/skills/page";

vi.mock("@/lib/utils", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/utils")>();
  return {
    ...actual,
    getCurrentUserId: () => ({ currentUserId: "user-123" }),
  };
});

vi.mock("@/components/common/Selection", () => ({
  default: ({
    name,
    placeholder,
    selectionItems,
    value,
    onValueChange,
    isDisabled,
  }: {
    name: string;
    placeholder: string;
    selectionItems: string[];
    value: string;
    onValueChange: (val: string) => void;
    isDisabled?: boolean;
  }) => (
    <select
      aria-label={placeholder}
      name={name}
      value={value ?? ""}
      disabled={isDisabled}
      onChange={(e) => onValueChange(e.target.value)}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {selectionItems.map((item) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  ),
}));

const ADD_PROFILE_SKILL = gql`
  mutation addProfileSkill($input: AddProfileSkillInput!) {
    addProfileSkill(skill: $input) {
      skills {
        name
        mastery
      }
    }
  }
`;

const baseQueryMocks = [
  {
    request: { query: GET_ALL_SKILLS },
    result: {
      data: {
        skills: {
          items: [
            {
              id: "skill-1",
              name: "React",
              category_name: "Frontend",
              category: { id: "cat-fe" },
            },
            {
              id: "skill-2",
              name: "Node.js",
              category_name: "Backend",
              category: { id: "cat-be" },
            },
          ],
        },
      },
    },
  },
  {
    request: {
      query: GET_USER_SKILLS,
      variables: { input: "user-123" },
    },
    result: {
      data: {
        profile: {
          skills: [{ name: "Node.js", mastery: "Expert" }],
        },
      },
    },
  },
];

describe("AddProfileSkill Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the trigger button and opens the dialog with filtered available skills", async () => {
    const user = userEvent.setup();

    render(
      <MockedProvider mocks={baseQueryMocks}>
        <AddProfileSkill />
      </MockedProvider>,
    );

    const triggerBtn = screen.getByRole("button", { name: /add skills/i });
    expect(triggerBtn).toBeTruthy();

    await user.click(triggerBtn);

    expect(screen.getByText("Add skill")).toBeTruthy();
    expect(screen.getByRole("button", { name: /^add$/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeTruthy();

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "React" })).toBeTruthy();
    });
    expect(screen.queryByRole("option", { name: "Node.js" })).toBeNull();
  });

  it("closes the dialog when CANCEL is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MockedProvider mocks={baseQueryMocks}>
        <AddProfileSkill />
      </MockedProvider>,
    );

    await user.click(screen.getByRole("button", { name: /add skills/i }));
    expect(screen.getByText("Add skill")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /cancel/i }));

    await waitFor(() => {
      expect(screen.queryByText("Add skill")).toBeNull();
    });
  });

  it("submits the selected skill and mastery, shows loader, and triggers refetch", async () => {
    const user = userEvent.setup();

    const mutationMock = {
      request: {
        query: ADD_PROFILE_SKILL,
        variables: {
          input: {
            userId: "user-123",
            name: "React",
            categoryId: "cat-fe",
            mastery: "Proficient",
          },
        },
      },
      delay: 100,
      result: {
        data: {
          addProfileSkill: {
            skills: [
              { name: "Node.js", mastery: "Expert" },
              { name: "React", mastery: "Proficient" },
            ],
          },
        },
      },
    };

    const refetchMock = {
      request: {
        query: GET_USER_SKILLS,
        variables: { input: "user-123" },
      },
      result: {
        data: {
          profile: {
            skills: [
              { name: "Node.js", mastery: "Expert" },
              { name: "React", mastery: "Proficient" },
            ],
          },
        },
      },
    };

    render(
      <MockedProvider mocks={[...baseQueryMocks, mutationMock, refetchMock]}>
        <AddProfileSkill />
      </MockedProvider>,
    );

    await user.click(screen.getByRole("button", { name: /add skills/i }));

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "React" })).toBeTruthy();
    });

    await user.selectOptions(screen.getByLabelText("Skills"), "React");
    await user.selectOptions(
      screen.getByLabelText("Skill Mastery"),
      "Proficient",
    );

    await user.click(screen.getByRole("button", { name: /^add$/i }));

    await waitFor(() => {
      expect(screen.queryByRole("button", { name: /add skills/i })).toBeNull();
    });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /add skills/i })).toBeTruthy();
    });
  });

  it("displays an error message when adding a skill fails", async () => {
    const user = userEvent.setup();

    const errorMutationMock = {
      request: {
        query: ADD_PROFILE_SKILL,
        variables: {
          input: {
            userId: "user-123",
            name: "React",
            categoryId: "cat-fe",
            mastery: "Novice",
          },
        },
      },
      result: {
        errors: [new GraphQLError("Failed to add skill")],
      },
    };

    render(
      <MockedProvider mocks={[...baseQueryMocks, errorMutationMock]}>
        <AddProfileSkill />
      </MockedProvider>,
    );

    await user.click(screen.getByRole("button", { name: /add skills/i }));

    await waitFor(() => {
      expect(screen.getByRole("option", { name: "React" })).toBeTruthy();
    });

    await user.selectOptions(screen.getByLabelText("Skills"), "React");
    await user.selectOptions(screen.getByLabelText("Skill Mastery"), "Novice");
    await user.click(screen.getByRole("button", { name: /^add$/i }));

    await waitFor(() => {
      expect(screen.getByText("Failed to add skill")).toBeTruthy();
    });
  });
});
