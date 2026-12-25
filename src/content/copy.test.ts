import { describe, expect, it } from "vitest";

import { bio, critics, folds, isFold, type Part, workedFor } from "./copy";

// Josh's own words, as they stood before they were folded. Opening everything has to give these back exactly.
const BIO = [
  "Josh Mu is an Australian-based independent contemporary dancer and yoga practitioner who has performed and taught internationally for over 15 years. His movement roots begin in breakdance and hip hop culture, and have expanded to include contemporary, ballet, circus, gymnastics, physical theatre and yoga.",
  "An award recipient for Outstanding Performance, Mu has performed with many of Australia’s leading major dance companies. Some of which are Chunky Move, Dancenorth, Stephanie Lake Company, Force Majeure, Shaun Parker & Company, and Marrugeku.",
  "Mu has choreographed works for Tracks Dance Theatre, Foxtel, Style Impressions Breakdance Krew, Ev & Bow, and ZERO for Sydney Dance Company.",
  "Computer programming has always been an obsession for Mu, and over the past few years he has leaned in to a taking on opportunities as a frontend software engineer, collaborating with developers from around the globe. The tech industry has provided Mu new insight and desire to find ways in which arts and technology can intersect.",
];

const SHUT = [
  "Josh Mu is an independent dancer. His movement roots begin in breakdance and hip hop culture.",
  "An award recipient, Mu has performed with many of Australia’s leading major dance companies.",
  "Mu has choreographed ZERO for Sydney Dance Company.",
  "Computer programming has always been an obsession.",
];

const REVIEWS = [
  "Josh Mu is the salient dancer. He commands the stage both with his dramatic range and the perfect control he exercises over his body",
  "Josh Mu's slinky rippling opening solo",
  "the joy, elevation and vivacity of Josh Mu",
  "Josh Mu is a strong performer, equally talented in drama and dance",
  "Mu inhabitating some extremely precise phrases",
  "The opening sequence of an outstandingly flexible male solo",
  "Josh Mu is a powerfully agile dancer",
];

const read = (parts: Part[], isOpen: (word: string) => boolean): string =>
  parts
    .map((part) => {
      if (typeof part === "string") return part;
      if ("text" in part) return part.text;
      if (!isFold(part)) return "";
      if (!isOpen(part.word)) return part.word;
      return (part.before ?? "") + part.word + read(part.more ?? [], isOpen);
    })
    .join("");

const wordsIn = (parts: Part[]): string[] =>
  parts.filter(isFold).flatMap((fold) => [fold.word, ...wordsIn(fold.more ?? [])]);

const everyReading = (parts: Part[]): string[] => {
  const words = wordsIn(parts);
  const readings = Array.from({ length: 2 ** words.length }, (_, state) =>
    read(parts, (word) => Boolean(state & (1 << words.indexOf(word)))),
  );
  return [...new Set(readings)];
};

const paragraphs = bio.map(({ parts }, i) => (i ? parts : ["Josh Mu", ...parts]));

describe("copy", () => {
  it("gives back the original bio, word for word, when everything is open", () => {
    expect(paragraphs.map((parts) => read(parts, () => true))).toEqual(BIO);
  });

  it("still reads as sentences when everything is shut", () => {
    expect(paragraphs.map((parts) => read(parts, () => false))).toEqual(SHUT);
  });

  it("gives back each review, word for word, when it is open", () => {
    expect(critics.filter(isFold).map((review) => read([review], () => true))).toEqual(REVIEWS);
  });

  it.each([...paragraphs, critics, workedFor].map((parts) => [read(parts, () => false), parts]))(
    "has no broken joins in any state: %s",
    (_, parts) => {
      for (const reading of everyReading(parts as Part[])) {
        expect(reading).not.toMatch(/ {2}| [,.]|[,.]{2}|\( | \)|[a-z][.,][A-Za-z]/);
      }
    },
  );

  it("names each Fold by a word no other Fold uses", () => {
    const words = folds.map((fold) => fold.word);
    expect(new Set(words).size).toBe(words.length);
  });
});
