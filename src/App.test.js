import { render, screen, fireEvent } from "@testing-library/react";
import {
  setupIntersectionMocking,
  resetIntersectionMocking,
  mockAllIsIntersecting,
} from "react-intersection-observer/test-utils";
import App from "./App";
beforeEach(() => {
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  localStorage.clear();
  window.history.replaceState({}, "", "/");
  window.matchMedia = jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }));
  setupIntersectionMocking(jest.fn);
});
afterEach(() => resetIntersectionMocking());
test("original portrait, sections, and new work are present", () => {
  render(<App />);
  mockAllIsIntersecting(true);
  expect(
    screen.getByRole("heading", { name: "Ekansh Chawla", level: 1 }),
  ).toBeInTheDocument();
  expect(screen.getByAltText("Ekansh Chawla")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Hobbies" })).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Read about Mercury" }),
  ).toHaveAttribute("href", "/projects/mercury");
  expect(
    screen.getByRole("link", { name: "Read about NodeAI" }),
  ).toHaveAttribute("href", "/projects/nodeai");
});
test("research deep link retains paper and limitations", () => {
  window.history.replaceState({}, "", "/research");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Fewer Rebalances",
  );
  expect(screen.getByRole("link", { name: /Download paper/ })).toHaveAttribute(
    "href",
    expect.stringContaining("zenodo.org/records/23298207/files/"),
  );
  expect(
    screen.getByText(/This is a retrospective working paper/),
  ).toBeInTheDocument();
});
test("theme control updates the existing theme", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Change theme" }));
  expect(localStorage.getItem("theme")).toBe("dark");
});
test("unknown route offers an explicit return home", () => {
  window.history.replaceState({}, "", "/missing");
  render(<App />);
  expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute(
    "href",
    "/",
  );
});
test("NodeAI scope and source are accurately represented", () => {
  window.history.replaceState({}, "", "/projects/nodeai");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("NodeAI");
  expect(
    screen.getByRole("link", { name: /View source on GitHub/ }),
  ).toHaveAttribute("href", "https://github.com/Ekanshthegreat/NodeAI-rework");
  expect(
    screen.getByRole("link", { name: "Open the simulator" }),
  ).toHaveAttribute("href", "https://nodeai.vip/#/app");
});

test("inference research deep link includes the report, artifact and limits", () => {
  window.history.replaceState({}, "", "/research/state-validity");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "When Timely Answers",
  );
  expect(screen.getByRole("link", { name: /Download paper/ })).toHaveAttribute(
    "href",
    "https://zenodo.org/records/23328001/files/state_validity_report.pdf?download=1",
  );
  expect(screen.getByRole("link", { name: /Code & results/ })).toHaveAttribute(
    "href",
    "https://zenodo.org/records/23328001/files/state-validity-research-v1.0.1.zip?download=1",
  );
  expect(
    screen.getByRole("link", { name: /DOI: 10.5281\/zenodo.23328001/ }),
  ).toHaveAttribute("href", "https://doi.org/10.5281/zenodo.23328001");
  expect(screen.getByRole("link", { name: /Zenodo record/ })).toHaveAttribute(
    "href",
    "https://zenodo.org/records/23328001",
  );
  expect(
    screen.getByText(/This is an unreviewed technical report/),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/The native asynchronous controls/),
  ).toBeInTheDocument();
});

test("the homepage points to a dedicated blog index", () => {
  render(<App />);
  expect(screen.getByRole("link", { name: "Blogs" })).toHaveAttribute(
    "href",
    "/blogs",
  );
  expect(screen.queryByText(/One column was reading/)).not.toBeInTheDocument();
});
test("future observations cannot change the past-only estimate", () => {
  window.history.replaceState({}, "", "/notes/backtest-weighting");
  render(<App />);
  expect(screen.getByText(/Full window mean/)).toHaveTextContent(
    "11.5 · Past only 4.0",
  );
  fireEvent.change(screen.getByRole("slider"), { target: { value: "1" } });
  expect(screen.getByText(/Full window mean/)).toHaveTextContent(
    "3.0 · Past only 4.0",
  );
});
test("the audit links through the first six parts and reprices the fixed sample", () => {
  window.history.replaceState({}, "", "/blogs");
  render(<App />);
  fireEvent.click(screen.getByText("One column was reading ahead"));
  for (const heading of [
    "What if I drop the best 50 days?",
    "The same 200 models, scored twice",
    "Would I retrain every month?",
    "Why I kept the dates attached",
    "Eleven days changed sign",
  ]) {
    fireEvent.click(screen.getByText(heading + " →"));
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
  }
  fireEvent.change(screen.getByRole("slider"), { target: { value: "6.18" } });
  expect(screen.getByText(/the net mean is/)).toHaveTextContent("0.00 bp");
});

test("the cost study leads to the clustering audit and back to the index", () => {
  window.history.replaceState({}, "", "/notes/costs");
  render(<App />);
  fireEvent.click(screen.getByText("How often was I ahead? →"));
  fireEvent.click(
    screen.getByText("What counts as an independent observation? →"),
  );
  expect(
    screen.getByRole("img", { name: /Two of sixteen/ }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByText("All posts →"));
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(
    "What counts as an independent observation?",
  );
});

test("the eight notes keep their research dates without revision stamps", () => {
  window.history.replaceState({}, "", "/blogs");
  const { container } = render(<App />);
  const dates = Array.from(
    container.querySelectorAll(".entry time"),
    (t) => t.dateTime,
  );
  expect(dates.reverse()).toEqual([
    "2026-02-18",
    "2026-12-30",
    "2026-03-01",
    "2026-08-25",
    "2026-12-30",
    "2026-09-20",
    "2026-12-30",
    "2026-12-30",
  ]);
  fireEvent.click(screen.getByText("What if I drop the best 50 days?"));
  expect(screen.queryByText(/revised/i)).toBeNull();
});

test("every research note includes readable math and its TeX source", () => {
  for (const slug of [
    "backtest-weighting",
    "tails",
    "placebo",
    "walk-forward",
    "pairing",
    "costs",
    "months",
    "clusters",
  ]) {
    window.history.replaceState({}, "", "/notes/" + slug);
    const { container, unmount } = render(<App />);
    const equations = container.querySelectorAll(".derivation");
    expect(equations.length).toBeGreaterThan(0);
    for (const equation of equations) {
      expect(equation.querySelector("math annotation")).toHaveTextContent(/\S/);
      expect(equation.querySelector(".katex-html")).toBeInTheDocument();
    }
    unmount();
  }
});
