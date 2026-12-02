import { gql } from "@apollo/client";
import { MockedProvider } from "@apollo/client/testing/react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SignUp from "@/app/(auth)/(auth-layout)/sign-up/page"; // Adjust path to your SignUp file
import { AUTH_ERROR_MESSAGES } from "@/app/(auth)/errors";
import { ROUTES } from "@/lib/routes";

// 1. Mock Next.js router
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// 2. Mock custom useLocalStorage hook
const mockSetNewItem = vi.fn();
vi.mock("@/hooks/helpers/useLocalStorage", () => ({
  useLocalStorage: () => ({
    setNewItem: mockSetNewItem,
  }),
}));

// 3. Replicate the exact SIGNUP mutation used in SignUp
const SIGNUP_MUTATION = gql`
  mutation signup($input: SignupInput!) {
    signup(auth: $input) {
      user {
        id
      }
      access_token
      refresh_token
    }
  }
`;

describe("SignUp Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the sign-up form fields and buttons", () => {
    render(
      <MockedProvider mocks={[]}>
        <SignUp />
      </MockedProvider>,
    );

    expect(screen.getByText("Sign up now")).toBeTruthy();
    expect(screen.getByText("Welcome! Sign up to continue")).toBeTruthy();
    expect(screen.getByPlaceholderText("Email")).toBeTruthy();
    expect(screen.getByPlaceholderText("Password")).toBeTruthy();
    expect(screen.getByPlaceholderText("Confirm Password")).toBeTruthy();
    expect(screen.getByRole("button", { name: /^sign up$/i })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /i have an account/i }),
    ).toBeTruthy();
  });

  it("disables the submit button and shows loading text while signing up", async () => {
    const user = userEvent.setup();

    const delayedMock = [
      {
        request: {
          query: SIGNUP_MUTATION,
          variables: {
            input: {
              email: "newuser@example.com",
              password: "password123",
              confirmPassword: "password123",
            },
          },
        },
        delay: 100,
        result: {
          data: {
            signup: {
              user: { id: "user-456" },
              access_token: "fake-access-token",
              refresh_token: "fake-refresh-token",
            },
          },
        },
      },
    ];

    render(
      <MockedProvider mocks={delayedMock}>
        <SignUp />
      </MockedProvider>,
    );

    await user.type(
      screen.getByPlaceholderText("Email"),
      "newuser@example.com",
    );
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.type(
      screen.getByPlaceholderText("Confirm Password"),
      "password123",
    );
    await user.click(screen.getByRole("button", { name: /^sign up$/i }));

    const loadingButton = screen.getByRole("button", {
      name: /signing up\.\.\./i,
    });
    expect(loadingButton).toHaveProperty("disabled", true);
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(ROUTES.main.employees);
    });
  });

  it("signs up successfully, saves user data to localStorage, and redirects", async () => {
    const user = userEvent.setup();

    const successMock = [
      {
        request: {
          query: SIGNUP_MUTATION,
          variables: {
            input: {
              email: "newuser@example.com",
              password: "password123",
              confirmPassword: "password123",
            },
          },
        },
        result: {
          data: {
            signup: {
              user: { id: "user-456" },
              access_token: "fake-access-token",
              refresh_token: "fake-refresh-token",
            },
          },
        },
      },
    ];

    render(
      <MockedProvider mocks={successMock}>
        <SignUp />
      </MockedProvider>,
    );

    await user.type(
      screen.getByPlaceholderText("Email"),
      "newuser@example.com",
    );
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.type(
      screen.getByPlaceholderText("Confirm Password"),
      "password123",
    );
    await user.click(screen.getByRole("button", { name: /^sign up$/i }));

    await waitFor(() => {
      expect(mockSetNewItem).toHaveBeenCalledWith("userData", {
        id: "user-456",
        access_token: "fake-access-token",
        refresh_token: "fake-refresh-token",
      });
      expect(mockPush).toHaveBeenCalledWith(ROUTES.main.employees);
    });
  });

  it("displays an error message when signup fails (e.g. password mismatch or existing user)", async () => {
    const user = userEvent.setup();

    const errorMock = [
      {
        request: {
          query: SIGNUP_MUTATION,
          variables: {
            input: {
              email: "existing@example.com",
              password: "password123",
              confirmPassword: "differentPassword",
            },
          },
        },
        error: new Error("confirmPasswordMismatch"),
      },
    ];

    render(
      <MockedProvider mocks={errorMock}>
        <SignUp />
      </MockedProvider>,
    );

    await user.type(
      screen.getByPlaceholderText("Email"),
      "existing@example.com",
    );
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.type(
      screen.getByPlaceholderText("Confirm Password"),
      "differentPassword",
    );
    await user.click(screen.getByRole("button", { name: /^sign up$/i }));

    await waitFor(() => {
      expect(
        screen.getByText(AUTH_ERROR_MESSAGES.confirmPasswordMismatch),
      ).toBeTruthy();
    });
    expect(mockSetNewItem).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("redirects to sign-in page when I HAVE AN ACCOUNT is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MockedProvider mocks={[]}>
        <SignUp />
      </MockedProvider>,
    );

    await user.click(
      screen.getByRole("button", { name: /i have an account/i }),
    );

    expect(mockPush).toHaveBeenCalledWith(ROUTES.auth.signIn);
  });
});
