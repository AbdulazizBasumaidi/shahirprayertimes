import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { InstallButton } from "./InstallButton";

afterEach(() => vi.restoreAllMocks());

describe("InstallButton", () => {
  it("opens the browser's native confirmation directly and hides after acceptance", async () => {
    const prompt = vi.fn().mockResolvedValue(undefined);
    const event = Object.assign(new Event("beforeinstallprompt"), {
      prompt,
      userChoice: Promise.resolve({ outcome: "accepted" }),
    });
    render(<InstallButton />);
    fireEvent(window, event);
    fireEvent.click(screen.getByRole("button", { name: "تثبيت التطبيق" }));

    await waitFor(() => expect(prompt).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByRole("button", { name: "تثبيت التطبيق" })).not.toBeInTheDocument());
  });

  it("shows no instructions when the browser offers no native prompt", () => {
    render(<InstallButton />);
    fireEvent.click(screen.getByRole("button", { name: "تثبيت التطبيق" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.queryByText(/الشاشة الرئيسية/)).not.toBeInTheDocument();
  });
});
