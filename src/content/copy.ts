import type { PictureId } from "./pictures";

/** A word that opens more of its own sentence. Shut or open, the sentence has to read properly. */
export interface Fold {
  word: string;
  /** Text that appears in front of the word. */
  before?: string;
  /** Text that appears after the word, which can hold further Folds. */
  more?: Part[];
  /** The picture the Stage changes to. */
  shows?: PictureId;
  /** Opens the ZERO film under the sentence. */
  film?: true;
}

export interface Link {
  text: string;
  href: string;
}

/** The critic a review is attributed to. */
export interface Critic {
  critic: string;
}

export type Part = string | Fold | Link | Critic;

interface Paragraph {
  id: string;
  parts: Part[];
}

export const isFold = (part: Part): part is Fold => typeof part === "object" && "word" in part;
export const isLink = (part: Part): part is Link => typeof part === "object" && "href" in part;

const review = (
  before: string,
  word: string,
  after: string,
  critic: string,
  shows: PictureId,
): Fold => ({ before, word, more: [after, { critic }], shows });

const between = (parts: Part[], separator: string): Part[] =>
  parts.flatMap((part, i) => (i ? [separator, part] : [part]));

const companies: Part[] = [
  { text: "Sydney Dance Company", href: "https://www.sydneydancecompany.com" },
  { text: "Dancenorth", href: "https://www.dancenorth.com.au" },
  { text: "Chunky Move", href: "https://chunkymove.com" },
  { text: "Stephanie Lake Company", href: "https://www.stephanielake.com.au" },
  { text: "Sydney Theatre Company", href: "https://www.sydneytheatre.com.au" },
  { text: "Force Majeure", href: "https://www.forcemajeure.com.au" },
  { text: "Marrugeku", href: "https://www.marrugeku.com.au" },
  { text: "Shaun Parker & Company", href: "https://www.shaunparkercompany.com" },
  { text: "Foxtel", href: "https://www.foxtel.com.au" },
  // Its site is gone, so it has no link.
  "Perth Theatre Company",
];

export const bio: Paragraph[] = [
  {
    id: "about",
    parts: [
      " is an ",
      { before: "Australian-based ", word: "independent", more: [" contemporary"], shows: "still" },
      " ",
      {
        word: "dancer",
        more: [
          " and ",
          {
            word: "yoga practitioner",
            more: [" who has performed and taught internationally for over 15 years"],
            shows: "forearm",
          },
        ],
        shows: "fall",
      },
      ". His movement roots begin in ",
      {
        word: "breakdance and hip hop culture",
        more: [
          ", and have expanded to include contemporary, ballet, circus, gymnastics, physical theatre and yoga",
        ],
        shows: "leap",
      },
      ".",
    ],
  },
  {
    id: "companies-danced-with",
    parts: [
      "An ",
      { word: "award recipient", more: [" for Outstanding Performance"], shows: "still" },
      ", Mu has performed with many of Australia’s leading ",
      {
        word: "major dance companies",
        more: [
          ". Some of which are Chunky Move, Dancenorth, Stephanie Lake Company, Force Majeure, Shaun Parker & Company, and Marrugeku",
        ],
        shows: "zero",
      },
      ".",
    ],
  },
  {
    id: "news",
    parts: [
      "Mu has ",
      {
        word: "choreographed",
        more: [
          " works for Tracks Dance Theatre, Foxtel, Style Impressions Breakdance Krew, Ev & Bow, and",
        ],
        shows: "zero",
      },
      " ",
      { word: "ZERO", film: true, shows: "zero" },
      " for Sydney Dance Company.",
    ],
  },
  {
    id: "code",
    parts: [
      "Computer programming has always been ",
      {
        word: "an obsession",
        more: [
          " for Mu, and over the past few years he has leaned in to a taking on opportunities as a frontend software engineer, collaborating with developers from ",
          {
            word: "around the globe",
            more: [
              ". The tech industry has provided Mu new insight and desire to find ways in which arts and technology can intersect",
            ],
          },
        ],
        shows: "face",
      },
      ".",
    ],
  },
];

export const critics: Part[] = between(
  [
    review(
      "Josh Mu is ",
      "the salient dancer",
      ". He commands the stage both with his dramatic range and the perfect control he exercises over his body",
      "aussietheatre.com.au",
      "still",
    ),
    review("Josh Mu's ", "slinky rippling", " opening solo", "ArtsHub", "fall"),
    review("the ", "joy, elevation and vivacity", " of Josh Mu", "Capital Times", "leap"),
    review(
      "Josh Mu is ",
      "a strong performer",
      ", equally talented in drama and dance",
      "Dance Australia",
      "still",
    ),
    review(
      "Mu inhabitating some ",
      "extremely precise",
      " phrases",
      "theatreview.org.nz",
      "forearm",
    ),
    review(
      "The opening sequence of an ",
      "outstandingly flexible",
      " male solo",
      "Sydney Morning Herald",
      "fall",
    ),
    review("Josh Mu is a ", "powerfully agile", " dancer", "Daily Review", "leap"),
  ],
  " / ",
);

export const workedFor: Part[] = [
  "Some ",
  { word: "companies", more: [" (", ...between(companies, ", "), ")"], shows: "zero" },
  " I have worked for",
];

/** Every Fold, outermost first, then in reading order: the order the Dial opens them. */
export const folds: Fold[] = (() => {
  const levels: Fold[][] = [];
  const walk = (parts: Part[], depth: number) => {
    for (const part of parts.filter(isFold)) {
      (levels[depth] ??= []).push(part);
      walk(part.more ?? [], depth + 1);
    }
  };
  for (const parts of [...bio.map((paragraph) => paragraph.parts), critics, workedFor])
    walk(parts, 0);
  return levels.flat();
})();
