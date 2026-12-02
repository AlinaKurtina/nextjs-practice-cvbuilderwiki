import { gql } from "@apollo/client";
import { MockedProvider } from "@apollo/client/testing/react"; // Use "@apollo/client/testing" if on Apollo v3
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SignIn from "@/app/(auth)/(auth-layout)/sign-in/page";
import { AUTH_ERROR_MESSAGES } from "@/app/(auth)/errors";
import { ROUTES } from "@/lib/routes";
import { GraphQLError } from "graphql";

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

// 3. Replicate the exact LOGIN mutation used in SignIn
const LOGIN_MUTATION = gql`
  mutation login($input: AuthInput!) {
    login(auth: $input) {
      user {
        id
      }
      access_token
      refresh_token
    }
  }
`;

describe("SignIn Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the sign-in form fields and buttons", () => {
    render(
      <MockedProvider mocks={[]}>
        <SignIn />
      </MockedProvider>,
    );

    expect(screen.getByText("Welcome back")).toBeTruthy();
    expect(screen.getByText("Hello again! Sign in to continue")).toBeTruthy();
    expect(screen.getByPlaceholderText("Email")).toBeTruthy();
    expect(screen.getByPlaceholderText("Password")).toBeTruthy();
    expect(screen.getByRole("button", { name: /^sign in$/i })).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /forgot password/i }),
    ).toBeTruthy();
  });

  it("disables the submit button and shows loading text while signing in", async () => {
    const user = userEvent.setup();

    const delayedMock = [
      {
        request: {
          query: LOGIN_MUTATION,
          variables: {
            input: {
              email: "test@example.com",
              password: "password123",
            },
          },
        },
        delay: 100,
        result: {
          data: {
            login: {
              user: { id: "user-123" },
              access_token: "fake-access-token",
              refresh_token: "fake-refresh-token",
            },
          },
        },
      },
    ];

    render(
      <MockedProvider mocks={delayedMock}>
        <SignIn />
      </MockedProvider>,
    );

    await user.type(screen.getByPlaceholderText("Email"), "test@example.com");
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /^sign in$/i }));

    const loadingButton = screen.getByRole("button", {
      name: /signing in\.\.\./i,
    });
    expect(loadingButton).toHaveProperty("disabled", true);
    
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith(ROUTES.main.employees);
    });
  });

  it("logs in successfully, saves user data to localStorage, and redirects", async () => {
    const user = userEvent.setup();

    const successMock = [
      {
        request: {
          query: LOGIN_MUTATION,
          variables: {
            input: {
              email: "test@example.com",
              password: "password123",
            },
          },
        },
        result: {
          data: {
            login: {
              user: { id: "user-123" },
              access_token: "fake-access-token",
              refresh_token: "fake-refresh-token",
            },
          },
        },
      },
    ];

    render(
      <MockedProvider mocks={successMock}>
        <SignIn />
      </MockedProvider>,
    );

    await user.type(screen.getByPlaceholderText("Email"), "test@example.com");
    await user.type(screen.getByPlaceholderText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: /^sign in$/i }));

    await waitFor(() => {
      expect(mockSetNewItem).toHaveBeenCalledWith("userData", {
        id: "user-123",
        access_token: "fake-access-token",
        refresh_token: "fake-refresh-token",
      });
      expect(mockPush).toHaveBeenCalledWith(ROUTES.main.employees);
    });
  });

  it("displays an error message when login fails", async () => {
    const user = userEvent.setup();

    const errorMock = [
      {
        request: {
          query: LOGIN_MUTATION, // ⚠️ Make sure this matches the exact query AST (see #2)
          variables: {
            input: {
              email: "lallipop435@gmail.com",
              password: "badpassword",
            },
          },
        },
        result: {
          errors: [new GraphQLError("invalidCredentials")],
        },
      },
    ];

    render(
      <MockedProvider mocks={errorMock}>
        <SignIn />
      </MockedProvider>,
    );

    await user.type(
      screen.getByPlaceholderText("Email"),
      "lallipop435@gmail.com",
    );
    await user.type(screen.getByPlaceholderText("Password"), "badpassword");
    await user.click(screen.getByRole("button", { name: /^sign in$/i }));

    await waitFor(() => {
      expect(
        screen.getByText(AUTH_ERROR_MESSAGES.invalidCredentials),
      ).toBeTruthy();
    });
    expect(mockSetNewItem).not.toHaveBeenCalled();
    expect(mockPush).not.toHaveBeenCalled();
  });

  it("redirects to forgot password page when FORGOT PASSWORD is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MockedProvider mocks={[]}>
        <SignIn />
      </MockedProvider>,
    );

    await user.click(screen.getByRole("button", { name: /forgot password/i }));

    expect(mockPush).toHaveBeenCalledWith(ROUTES.auth.forgotPassword);
  });
});
