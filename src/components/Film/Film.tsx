import { useEffect, useState } from "react";

const PLAYER = "https://player.vimeo.com/video/456437416?autoplay=1&byline=0&portrait=0&dnt=1";

/** The ZERO preview. Vimeo loads only once someone presses play, and stops when the Fold shuts. */
export const Film = ({ open }: { open: boolean }) => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!open) setPlaying(false);
  }, [open]);

  return (
    <div id="film" className={open ? "fold fold-open fold-block" : "fold fold-block"}>
      {open && playing ? (
        <iframe
          title="ZERO preview"
          src={PLAYER}
          className="block w-full aspect-video bg-black"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="px-4 py-3 text-lg leading-none tracking-normal bg-themeText text-themeBg hover:bg-themeAccent"
        >
          Play ZERO
        </button>
      )}
      <p className="mt-2 text-lg tracking-normal">
        What I did in 2020. Here is a preview of my most recent work.{" "}
        <a href="https://vimeo.com/456437416" target="_blank" rel="noopener">
          Watch on Vimeo
        </a>
      </p>
    </div>
  );
};
