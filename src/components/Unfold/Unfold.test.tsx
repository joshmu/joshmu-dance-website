import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Unfold } from "./Unfold";

const word = (name: string) => screen.getByRole("button", { name });
const isOpen = (name: string) => word(name).getAttribute("aria-expanded") === "true";
const dial = () => screen.getByRole<HTMLInputElement>("slider");
const turnTo = (value: number) => fireEvent.change(dial(), { target: { value } });
const shownPicture = () => document.querySelector('.stage img[data-state="on"]')!;

describe("Unfold", () => {
  beforeEach(() => {
    window.scrollBy = vi.fn();
  });

  it("opens and shuts a word on click", async () => {
    render(<Unfold />);
    const user = userEvent.setup();
    expect(isOpen("dancer")).toBe(false);

    await user.click(word("dancer"));
    expect(isOpen("dancer")).toBe(true);

    await user.click(word("dancer"));
    expect(isOpen("dancer")).toBe(false);
  });

  it.each(["{Enter}", " "])("opens a word from the keyboard with %j", async (key) => {
    render(<Unfold />);
    word("dancer").focus();

    await userEvent.setup().keyboard(key);

    expect(isOpen("dancer")).toBe(true);
  });

  it("shuts the words inside a word along with it", async () => {
    render(<Unfold />);
    const user = userEvent.setup();
    await user.click(word("dancer"));
    await user.click(word("yoga practitioner"));

    await user.click(word("dancer"));
    await user.click(word("dancer"));

    expect(isOpen("yoga practitioner")).toBe(false);
  });

  it("holds the pressed word still by scrolling the page when text opens before it", async () => {
    render(<Unfold />);
    const pressed = word("powerfully agile");
    const tops = [300, 343];
    pressed.getClientRects = () => [{ top: tops.shift() }] as unknown as DOMRectList;

    await userEvent.setup().click(pressed);

    expect(window.scrollBy).toHaveBeenCalledWith(0, 43);
  });

  describe("the Dial", () => {
    it("runs from everything shut to everything open", () => {
      render(<Unfold />);
      const words = document.querySelectorAll(".word");
      expect(dial().max).toBe(String(words.length));
      expect(document.querySelectorAll('.word[aria-expanded="true"]')).toHaveLength(0);

      turnTo(words.length);

      expect(document.querySelectorAll('.word[aria-expanded="true"]')).toHaveLength(words.length);
      expect(dial().getAttribute("aria-valuetext")).toBe(
        `${words.length} of ${words.length} parts open`,
      );
    });

    it("never shuts a word the visitor opened when asked for more", async () => {
      render(<Unfold />);
      await userEvent.setup().click(word("powerfully agile"));
      expect(dial().value).toBe("1");

      turnTo(3);

      expect(isOpen("powerfully agile")).toBe(true);
      expect(document.querySelectorAll('.word[aria-expanded="true"]')).toHaveLength(3);
    });

    it("never leaves a word open inside a shut one", () => {
      render(<Unfold />);
      const steps = Number(dial().max);
      const values = [...Array(steps).keys(), ...[...Array(steps).keys()].reverse()];
      for (const value of values) {
        turnTo(value);
        if (isOpen("yoga practitioner")) expect(isOpen("dancer")).toBe(true);
        if (isOpen("around the globe")) expect(isOpen("an obsession")).toBe(true);
      }
    });
  });

  it("changes the picture to match the word, and back when it shuts", async () => {
    render(<Unfold />);
    const user = userEvent.setup();
    expect(shownPicture().getAttribute("src")).toContain("forearm");

    await user.click(word("dancer"));
    expect(shownPicture().getAttribute("src")).toContain("falling");
    expect(screen.getAllByRole("img")).toEqual([shownPicture()]);

    await user.click(word("dancer"));
    expect(shownPicture().getAttribute("src")).toContain("forearm");
  });

  it("loads Vimeo only on play, and stops it when ZERO shuts", async () => {
    render(<Unfold />);
    const user = userEvent.setup();
    await user.click(word("ZERO"));
    expect(screen.queryByTitle("ZERO preview")).toBeNull();

    await user.click(word("Play ZERO"));
    expect(screen.getByTitle("ZERO preview").getAttribute("src")).toContain("456437416");

    await user.click(word("ZERO"));
    expect(screen.queryByTitle("ZERO preview")).toBeNull();
  });

  it("links straight to hello@joshmu.com", () => {
    render(<Unfold />);
    const link = screen.getByRole("link", { name: "hello@joshmu.com" });
    expect(link.getAttribute("href")).toBe("mailto:hello@joshmu.com");
  });

  it("keeps every address the old page could be linked to by", () => {
    render(<Unfold />);
    for (const id of ["home", "about", "news", "critics", "contact"])
      expect(document.getElementById(id), id).not.toBeNull();
  });

  it("links every Company that still has a site", () => {
    render(<Unfold />);
    const companies = within(document.getElementById("companies")!);
    expect(companies.getAllByRole("link")).toHaveLength(9);
    expect(companies.queryByRole("link", { name: "Perth Theatre Company" })).toBeNull();
  });
});
