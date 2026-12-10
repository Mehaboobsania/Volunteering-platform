import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { EventContext } from "../EventContext";
import SuggestEvent, { readFileAsDataURL } from "./SuggestEvent";

function renderSuggestEvent(addEvent = jest.fn()) {
  render(
    <EventContext.Provider value={{ events: [], addEvent }}>
      <SuggestEvent />
    </EventContext.Provider>
  );
  return addEvent;
}

beforeEach(() => {
  jest.spyOn(window, "alert").mockImplementation(() => {});
});

afterEach(() => {
  window.alert.mockRestore();
});

test("async FileReader produces a real data-URL image preview", async () => {
  const file = new File(["fake image bytes"], "pollution.jpg", {
    type: "image/jpeg",
  });

  // Test the promise wrapper directly...
  await expect(readFileAsDataURL(file)).resolves.toMatch(
    /^data:image\/jpeg;base64,/
  );

  // ...and test the actual rendered preview through the form input.
  renderSuggestEvent();

  const input = screen.getByLabelText(/upload affected area images/i);
  fireEvent.change(input, { target: { files: [file] } });

  const preview = await screen.findByAltText("Uploaded affected area 1");
  expect(preview).toBeInTheDocument();
  expect(preview.src).toMatch(/^data:image\/jpeg;base64,/);
});

test("submits a complete local event with real image data, time, safe defaults, and no invented volunteers", async () => {
  const addEvent = renderSuggestEvent();

  fireEvent.change(screen.getByPlaceholderText("Event Name"), {
    target: { value: "River cleanup" },
  });
  fireEvent.change(screen.getByPlaceholderText("Event Location"), {
    target: { value: "Musi River" },
  });
  fireEvent.change(screen.getByPlaceholderText(/time/i), {
    target: { value: "9:00 AM - 12:00 PM" },
  });

  const dateInput = document.querySelector('input[name="date"]');
  fireEvent.change(dateInput, { target: { value: "2026-12-15" } });
  fireEvent.change(screen.getByPlaceholderText(/describe the issue/i), {
    target: { value: "Plastic along the river bank" },
  });

  const file = new File(["image"], "affected.png", { type: "image/png" });
  fireEvent.change(screen.getByLabelText(/upload affected area images/i), {
    target: { files: [file] },
  });

  await screen.findByAltText("Uploaded affected area 1");

  fireEvent.submit(screen.getByRole("button", { name: /submit suggestion/i }).closest("form"));

  await waitFor(() => expect(addEvent).toHaveBeenCalledTimes(1));

  const submitted = addEvent.mock.calls[0][0];
  expect(submitted).toMatchObject({
    name: "River cleanup",
    location: "Musi River",
    date: "2026-12-15",
    time: "9:00 AM - 12:00 PM",
    description: "Plastic along the river bank",
    volunteers: 0,
    trashCollected: 0,
    totalTrash: 0,
  });
  expect(submitted.images[0]).toMatch(/^data:image\/png;base64,/);
  expect(submitted.image).toBe(submitted.images[0]);
  expect(Object.prototype.hasOwnProperty.call(submitted, "volunteers")).toBe(true);
  expect(submitted.volunteers).toBe(0);
});
