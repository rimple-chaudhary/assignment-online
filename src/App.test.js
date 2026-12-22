import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

// jsdom has no canvas, so show each chart's labels and categories as text instead.
jest.mock("./components/charts/EChart", () => ({ option, label }) => (
  <div role="img" aria-label={label}>
    {option.xAxis?.data.join(" ")}
  </div>
));

const chart = (name) => screen.getByRole("img", { name });

test("shows every metric and chart", () => {
  render(<App />);

  ["Total Visits", "Total Subscribers", "Active Users", "Total Clicks"].forEach((title) =>
    expect(screen.getByText(title)).toBeInTheDocument()
  );
  ["User Traffic", "Location", "Conversion Rate", "Website Analytics"].forEach((name) =>
    expect(screen.getByRole("heading", { name })).toBeInTheDocument()
  );
  expect(screen.getAllByRole("img", { name: /./ })).toHaveLength(4);
});

test("colours a change by its direction", () => {
  render(<App />);

  expect(screen.getByText("+1.29%")).toHaveClass("is-up");
  expect(screen.getByText("-1.29%")).toHaveClass("is-down");
});

test("switches the analytics period", () => {
  render(<App />);
  expect(chart("Monthly visitors and sign-ups")).toHaveTextContent("Jan Feb Mar Apr May");

  fireEvent.click(screen.getByText("Weekly"));
  expect(chart("Weekly visitors and sign-ups")).toHaveTextContent("Mon Tue Wed Thu Fri Sat Sun");

  fireEvent.click(screen.getByText("Yearly"));
  expect(chart("Yearly visitors and sign-ups")).toHaveTextContent("2020 2021 2022 2023");
});

test("narrows the traffic chart to the chosen period", async () => {
  render(<App />);
  expect(chart(/Monthly change/)).toHaveTextContent(/^Jan .* Nov$/);

  fireEvent.mouseDown(screen.getByRole("combobox", { name: "Period" }));
  fireEvent.click(await screen.findByText("Last 3 months"));
  expect(chart(/Monthly change/)).toHaveTextContent("Sep Oct Nov");
});
