import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppProvider } from "../context/AppContext";
import Tasks from "../pages/Tasks";

describe("Tasks page", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("ph_tasks_v2", JSON.stringify([{ id: 1, title: "Write report", completed: false, priority: "medium", createdAt: Date.now() }]));
  });
  const setup = () => render(<AppProvider><Tasks /></AppProvider>);

  it("adds a task", async () => {
    setup();
    await userEvent.type(screen.getByLabelText(/new task/i), "Book flights");
    await userEvent.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.getByText("Book flights")).toBeInTheDocument();
  });

  it("completes and deletes a task", async () => {
    setup();
    await userEvent.click(screen.getByRole("checkbox", { name: /write report/i }));
    expect(screen.getByRole("checkbox", { name: /write report/i })).toBeChecked();
    await userEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(screen.queryByText("Write report")).not.toBeInTheDocument();
  });
});
