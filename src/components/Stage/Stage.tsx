import { useEffect, useRef, useState } from "react";

import { type Picture, type PictureId, pictures } from "@/content/pictures";

const ids = Object.keys(pictures) as PictureId[];

/** The one large picture beside the text. It changes to match the word that was opened. */
export const Stage = ({ picture }: { picture: PictureId }) => {
  // The first picture has the network to itself. The rest follow once the page is up.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // Keep the last picture underneath while the new one fades in over it.
  const last = useRef(picture);
  const under = last.current;
  useEffect(() => {
    last.current = picture;
  }, [picture]);

  const { credit }: Picture = pictures[picture];

  return (
    <figure className="stage">
      {ids.map((id) => {
        const { src, width, height, alt, focus, whole }: Picture = pictures[id];
        const current = id === picture;
        if (!current && !ready) return null;
        return (
          <img
            key={id}
            src={src}
            width={width}
            height={height}
            alt={current ? alt : ""}
            aria-hidden={!current}
            fetchPriority={current ? "high" : "low"}
            data-state={current ? "on" : id === under ? "under" : "off"}
            className={whole ? "object-contain" : "object-cover"}
            style={{ objectPosition: focus }}
          />
        );
      })}
      {credit && (
        <figcaption>
          Photo:{" "}
          <a href="https://pedrogreig.com" target="_blank" rel="noopener">
            {credit}
          </a>
        </figcaption>
      )}
    </figure>
  );
};
