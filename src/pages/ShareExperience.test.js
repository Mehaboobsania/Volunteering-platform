import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ShareExperience from "./ShareExperience";

let createObjectURLMock;
let revokeObjectURLMock;
let originalCreateObjectURL;
let originalRevokeObjectURL;

beforeEach(() => {
  originalCreateObjectURL = URL.createObjectURL;
  originalRevokeObjectURL = URL.revokeObjectURL;

  let id = 0;
  createObjectURLMock = jest.fn(() => `blob:local-preview-${++id}`);
  revokeObjectURLMock = jest.fn();

  Object.defineProperty(URL, "createObjectURL", {
    configurable: true,
    value: createObjectURLMock,
  });
  Object.defineProperty(URL, "revokeObjectURL", {
    configurable: true,
    value: revokeObjectURLMock,
  });

  jest.spyOn(window, "alert").mockImplementation(() => {});
});

afterEach(() => {
  window.alert.mockRestore();
  Object.defineProperty(URL, "createObjectURL", {
    configurable: true,
    value: originalCreateObjectURL,
  });
  Object.defineProperty(URL, "revokeObjectURL", {
    configurable: true,
    value: originalRevokeObjectURL,
  });
});

test("local-only sharing renders media and revokes object URLs on unmount", () => {
  const { unmount } = render(<ShareExperience />);

  fireEvent.change(screen.getByPlaceholderText("Your Name"), {
    target: { value: "Ada" },
  });
  fireEvent.change(screen.getByPlaceholderText("Share your story..."), {
    target: { value: "A cleaner beach" },
  });

  const file = new File(["image"], "beach.png", { type: "image/png" });
  fireEvent.change(screen.getByLabelText(/upload photos or videos/i), {
    target: { files: [file] },
  });

  expect(createObjectURLMock).toHaveBeenCalledWith(file);

  fireEvent.submit(screen.getByRole("button", { name: /share experience/i }).closest("form"));

  expect(screen.getByText("A cleaner beach")).toBeInTheDocument();
  expect(screen.getByAltText("Uploaded")).toHaveAttribute(
    "src",
    "blob:local-preview-1"
  );

  unmount();
  expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:local-preview-1");
});

test("object URLs created for pending but unsubmitted media are also revoked", () => {
  const { unmount } = render(<ShareExperience />);

  const video = new File(["video"], "cleanup.mp4", { type: "video/mp4" });
  fireEvent.change(screen.getByLabelText(/upload photos or videos/i), {
    target: { files: [video] },
  });

  expect(createObjectURLMock).toHaveBeenCalledTimes(1);
  unmount();
  expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:local-preview-1");
});
