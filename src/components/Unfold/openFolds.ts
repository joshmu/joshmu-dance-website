import { type Fold, folds, isFold } from "@/content/copy";

/** The words that are open. Order follows when they were opened. */
export type Open = readonly string[];

const inside = (fold: Fold): string[] =>
  (fold.more ?? []).filter(isFold).flatMap((child) => [child.word, ...inside(child)]);

/** Open a word, or shut it along with anything open inside it. */
export function toggle(open: Open, fold: Fold): Open {
  if (!open.includes(fold.word)) return [...open, fold.word];
  const shut = [fold.word, ...inside(fold)];
  return open.filter((word) => !shut.includes(word));
}

/** Longer only ever adds and shorter only ever removes, so the Dial never undoes what a visitor opened. */
export function resize(open: Open, length: number): Open {
  const words = folds.map((fold) => fold.word);
  if (length > open.length) {
    const added = words.filter((word) => !open.includes(word)).slice(0, length - open.length);
    return [...open, ...added];
  }
  const removed = words
    .filter((word) => open.includes(word))
    .reverse()
    .slice(0, open.length - length);
  return open.filter((word) => !removed.includes(word));
}

/** The picture belonging to the newest open word that has one. */
export function picture(open: Open) {
  const newest = [...open].reverse().map((word) => folds.find((fold) => fold.word === word));
  return newest.find((fold) => fold?.shows)?.shows ?? "forearm";
}
