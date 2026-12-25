export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** The point the crop keeps in view, as a CSS object-position. */
  focus: string;
  /** A crop would cut the body, so show all of it. */
  whole?: boolean;
  credit?: string;
}

const greig = "Pedro Greig";

export const pictures = {
  // Cropped so its wall and pillars land exactly on those in `fall`: swap one for the other and only Josh moves.
  forearm: {
    src: "/assets/web/forearm_pg.webp",
    width: 1800,
    height: 1200,
    alt: "Josh Mu balancing upside down on one forearm at Carriageworks, Sydney",
    focus: "52% 50%",
    credit: greig,
  },
  fall: {
    src: "/assets/web/falling_pg.webp",
    width: 1800,
    height: 1200,
    alt: "Josh Mu falling onto one hand with his legs arched overhead at Carriageworks, Sydney",
    focus: "52% 50%",
    credit: greig,
  },
  still: {
    src: "/assets/web/standing_pg.webp",
    width: 1100,
    height: 1650,
    alt: "Josh Mu standing straight between iron pillars",
    focus: "50% 58%",
    credit: greig,
  },
  zero: {
    src: "/assets/web/zero_group_pg.webp",
    width: 1800,
    height: 1200,
    alt: "Dancers in a tangle under a bar of white light in Josh Mu's choreographic work ZERO",
    focus: "50% 50%",
    credit: greig,
  },
  face: {
    src: "/assets/web/headshot.webp",
    width: 744,
    height: 841,
    alt: "Josh Mu, portrait",
    focus: "50% 35%",
  },
  leap: {
    src: "/assets/web/avatar.webp",
    width: 1100,
    height: 1100,
    alt: "Josh Mu mid leap, curled forward",
    focus: "50% 50%",
    whole: true,
  },
} satisfies Record<string, Picture>;

export type PictureId = keyof typeof pictures;
