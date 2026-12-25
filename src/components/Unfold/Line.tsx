import type { KeyboardEvent } from "react";

import { type Fold, isFold, isLink, type Part } from "@/content/copy";

import type { Open } from "./openFolds";

interface LineProps {
  parts: Part[];
  open: Open;
  onPress: (fold: Fold, word: Element) => void;
}

/** One sentence. Shut text is in the page but not displayed, so search engines and no-script visitors get it all. */
export const Line = ({ parts, open, onPress }: LineProps) =>
  parts.map((part, i) => {
    if (typeof part === "string") return part;
    if (isLink(part))
      return (
        <a key={part.href} href={part.href} target="_blank" rel="noopener">
          {part.text}
        </a>
      );
    if (isFold(part)) return <Word key={part.word} fold={part} open={open} onPress={onPress} />;
    return (
      <cite key={i} className="text-[0.66em] tracking-normal">
        {" "}
        {part.critic}
      </cite>
    );
  });

const Word = ({ fold, open, onPress }: Omit<LineProps, "parts"> & { fold: Fold }) => {
  const { word, before, more, film } = fold;
  const isOpen = open.includes(word);
  const shown = isOpen ? "fold fold-open" : "fold";

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    onPress(fold, event.currentTarget);
  };

  return (
    <>
      {before && <span className={shown}>{before}</span>}
      {/* A real <button> can't wrap across lines, and these are phrases inside a sentence. */}
      <span
        role="button"
        tabIndex={0}
        className="word"
        aria-expanded={isOpen}
        aria-controls={film && "film"}
        onClick={(event) => onPress(fold, event.currentTarget)}
        onKeyDown={handleKeyDown}
      >
        {word}
      </span>
      {more && (
        <span className={shown}>
          <Line parts={more} open={open} onPress={onPress} />
        </span>
      )}
    </>
  );
};
