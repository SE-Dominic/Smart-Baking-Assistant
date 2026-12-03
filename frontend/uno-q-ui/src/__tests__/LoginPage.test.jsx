import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import LoginPage from "../pages/LoginPage";
import { supabase } from "../lib/supabaseClient";

// Replace the real Supabase client with a fake one we control
vi.mock("../lib/supabaseClient", () => ({
  supabase: { auth: { signInWithPassword: vi.fn(), signUp: vi.fn() } },
}));

// Helper: type an email and password, then click a button
async function fillAndSubmit(user, email, password, buttonName) {
  await user.type(screen.getByLabelText(/email/i), email);
  await user.type(screen.getByLabelText(/password/i), password);
  await user.click(screen.getByRole("button", { name: buttonName }));
}

describe("TC-002 Login page (Supabase auth mocked)", () => {
  beforeEach(() => vi.clearAllMocks());

  it("TC-002a logs in with valid credentials", async () => {
    // Arrange: fake Supabase says "correct password"
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: { email: "test@example.com" } },
      error: null,
    });
    const user = userEvent.setup();
    render(<LoginPage />);

    // Act
    await fillAndSubmit(user, "test@example.com", "CorrectPass123", /^log in$/i);

    // Assert: right data sent, welcome message shown
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "CorrectPass123",
    });
    expect(await screen.findByText("Welcome back, test@example.com!")).toBeInTheDocument();
  });

  it("TC-002b shows an error when the password is wrong", async () => {
    // Arrange: fake Supabase says "wrong password"
    supabase.auth.signInWithPassword.mockResolvedValue({
      data: { user: null, session: null },
      error: { message: "Invalid login credentials" },
    });
    const user = userEvent.setup();
    render(<LoginPage />);

    // Act
    await fillAndSubmit(user, "test@example.com", "WrongPass1", /^log in$/i);

    // Assert: error shown, no welcome message
    expect(await screen.findByText("Invalid login credentials")).toBeInTheDocument();
    expect(screen.queryByText(/welcome back,/i)).not.toBeInTheDocument();
  });

  it("TC-002c creates a new account in sign-up mode", async () => {
    // Arrange: fake Supabase says "account created"
    supabase.auth.signUp.mockResolvedValue({
      data: { user: { email: "new@example.com" } },
      error: null,
    });
    const user = userEvent.setup();
    render(<LoginPage />);

    // Act: switch to sign-up mode, then submit
    await user.click(screen.getByRole("button", { name: /create an account/i }));
    expect(screen.getByRole("heading", { name: /create an account/i })).toBeInTheDocument();
    await fillAndSubmit(user, "new@example.com", "NewPass123", /^sign up$/i);

    // Assert
    expect(supabase.auth.signUp).toHaveBeenCalledWith({
      email: "new@example.com",
      password: "NewPass123",
    });
    expect(await screen.findByText("Account created! Check your email to confirm.")).toBeInTheDocument();
  });
});