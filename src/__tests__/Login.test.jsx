import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Login from "../pages/Login";

const setup = () => render(<MemoryRouter><AuthProvider><Login /></AuthProvider></MemoryRouter>);
const submit = () => userEvent.click(screen.getByRole("button", { name: /log in/i }));

describe("Login page", () => {
  beforeEach(() => localStorage.clear());

  it("shows an error when the number is incomplete", async () => {
    setup();
    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent(/9 digits/i);
  });

  it("shows an error when the field is empty", async () => {
    setup();
    await userEvent.clear(screen.getByLabelText(/phone number/i));
    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent(/required/i);
  });

  it("shows an error for a number without +254", async () => {
    setup();
    const input = screen.getByLabelText(/phone number/i);
    await userEvent.clear(input);
    await userEvent.type(input, "0712345678");
    await submit();
    expect(await screen.findByText(/must start with the country code/i)).toBeInTheDocument();
  });

  it("logs in with any valid +254 number", async () => {
    setup();
    const input = screen.getByLabelText(/phone number/i);
    await userEvent.clear(input);
    await userEvent.type(input, "+254799000111");
    await submit();
    expect(localStorage.getItem("ph_auth_phone")).toBe("+254799000111");
  });
});
