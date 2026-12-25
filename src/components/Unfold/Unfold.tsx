"use client";

import { type ReactNode, useRef, useState } from "react";

import { Film } from "@/components/Film/Film";
import { Stage } from "@/components/Stage/Stage";
import { bio, critics, type Fold, folds, type Part, workedFor } from "@/content/copy";

import { Line } from "./Line";
import { type Open, picture, resize, toggle } from "./openFolds";
import { useHeldPosition } from "./useHeldPosition";

const EMAIL = "hello@joshmu.com";

export const Unfold = ({ children }: { children?: ReactNode }) => {
  const [open, setOpen] = useState<Open>([]);
  const text = useRef<HTMLDivElement>(null);
  const hold = useHeldPosition();

  const press = (fold: Fold, word: Element) => {
    hold(word);
    setOpen((now) => toggle(now, fold));
  };

  const turn = (length: number) => {
    const lines = [...(text.current?.querySelectorAll("p") ?? [])];
    hold(lines.find((p) => p.getBoundingClientRect().bottom > window.innerHeight / 3));
    setOpen((now) => resize(now, length));
  };

  const line = (parts: Part[]) => <Line parts={parts} open={open} onPress={press} />;

  return (
    <main id="home">
      <Stage picture={picture(open)} />

      <div ref={text} className="copy">
        {bio.map(({ id, parts }) => (
          <section key={id} id={id}>
            {id === "about" && <h1>Josh Mu</h1>}
            <p>{line(parts)}</p>
            {id === "news" && <Film open={open.includes("ZERO")} />}
          </section>
        ))}

        <section id="critics">
          <h2>From the critics</h2> <p>{line(critics)}.</p>
        </section>

        <section id="companies">
          <h2>{line(workedFor)}.</h2>
        </section>

        <section id="contact">
          <h2>Feel free to contact me.</h2>{" "}
          <p>
            Let&apos;s talk! <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </section>

        {children}
      </div>

      <div className="dial">
        <label>
          <span aria-hidden>Shorter</span>
          <input
            type="range"
            min={0}
            max={folds.length}
            value={open.length}
            onChange={(event) => turn(Number(event.target.value))}
            aria-label="How much of the text to show"
            aria-valuetext={`${open.length} of ${folds.length} parts open`}
          />
          <span aria-hidden>Longer</span>
        </label>
      </div>
    </main>
  );
};
