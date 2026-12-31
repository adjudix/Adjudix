import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { QueryForm } from "@/components/patterns/query-form";

afterEach(() => vi.unstubAllGlobals());

it("shows the review step before a filing is sent", async () => {
  const send = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", send);
  Element.prototype.scrollIntoView = vi.fn();
  render(
    <QueryForm
      formName="Test filing"
      formKey="odr-update"
      kind="filing"
      fields={[]}
      submitLabel="Send the Change"
      sections={[{ title: "Your details", fields: ["name", "email"] }]}
    />,
  );
  fireEvent.change(document.querySelector('[name="name"]')!, { target: { value: "A Party" } });
  fireEvent.change(document.querySelector('[name="email"]')!, { target: { value: "party@example.com" } });

  const review = screen.getByRole("button", { name: "Review" });
  fireEvent.click(review);

  // A new button: were it the same element, the browser would submit on this click.
  const submit = await screen.findByRole("button", { name: "Send the Change" });
  expect(submit).not.toBe(review);
  expect(send).not.toHaveBeenCalled();
});
