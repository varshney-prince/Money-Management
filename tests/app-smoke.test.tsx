import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { DashboardPage } from "@/features/dashboard/dashboard-page";
import { LessonsPage } from "@/features/lessons/lessons-page";
import { RoadmapPage } from "@/features/roadmap/roadmap-page";

function renderPage(page: React.ReactNode) {
  return render(
    <ThemeProvider>
      <MemoryRouter>{page}</MemoryRouter>
    </ThemeProvider>,
  );
}

describe("app smoke tests", () => {
  it("renders the dashboard", () => {
    renderPage(<DashboardPage />);
    expect(screen.getByRole("heading", { name: /Namaste/i })).toBeInTheDocument();
    expect(screen.getByText(/Study streak/i)).toBeInTheDocument();
  });

  it("renders the lessons library", () => {
    renderPage(<LessonsPage />);
    expect(screen.getByRole("heading", { name: /Curriculum library/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Search lessons/i)).toBeInTheDocument();
  });

  it("renders the roadmap", () => {
    renderPage(<RoadmapPage />);
    expect(screen.getByRole("heading", { name: /24-week journey/i })).toBeInTheDocument();
  });
});
