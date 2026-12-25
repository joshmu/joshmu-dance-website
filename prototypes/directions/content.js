// The live site's own copy, word for word. Prototypes may split it, never rewrite it.
window.C = {
  name: "Josh Mu",
  roles: ["performer", "choreographer", "teacher"],
  bio: [
    "Josh Mu is an Australian-based independent contemporary dancer and yoga practitioner who has performed and taught internationally for over 15 years. His movement roots begin in breakdance and hip hop culture, and have expanded to include contemporary, ballet, circus, gymnastics, physical theatre and yoga.",
    "An award recipient for Outstanding Performance, Mu has performed with many of Australia’s leading major dance companies. Some of which are Chunky Move, Dancenorth, Stephanie Lake Company, Force Majeure, Shaun Parker & Company, and Marrugeku.",
    "Mu has choreographed works for Tracks Dance Theatre, Foxtel, Style Impressions Breakdance Krew, Ev & Bow, and ZERO for Sydney Dance Company.",
    "Computer programming has always been an obsession for Mu, and over the past few years he has leaned in to a taking on opportunities as a frontend software engineer, collaborating with developers from around the globe. The tech industry has provided Mu new insight and desire to find ways in which arts and technology can intersect.",
  ],
  companies: [
    ["Sydney Dance Company", "https://www.sydneydancecompany.com"],
    ["Dancenorth", "https://www.dancenorth.com.au"],
    ["Chunky Move", "https://chunkymove.com"],
    ["Stephanie Lake Company", "https://www.stephanielake.com.au"],
    ["Sydney Theatre Company", "https://www.sydneytheatre.com.au"],
    ["Force Majeure", "https://www.forcemajeure.com.au"],
    ["Marrugeku", "https://www.marrugeku.com.au"],
    ["Shaun Parker & Company", "https://www.shaunparkercompany.com"],
    ["Foxtel", "https://www.foxtel.com.au"],
    ["Perth Theatre Company", null], // perththeatre.com.au no longer exists
  ],
  reviews: [
    [
      "Josh Mu is the salient dancer. He commands the stage both with his dramatic range and the perfect control he exercises over his body",
      "aussietheatre.com.au",
    ],
    ["Josh Mu's slinky rippling opening solo", "ArtsHub"],
    ["the joy, elevation and vivacity of Josh Mu", "Capital Times"],
    ["Josh Mu is a strong performer, equally talented in drama and dance", "Dance Australia"],
    ["Mu inhabitating some extremely precise phrases", "theatreview.org.nz"],
    ["The opening sequence of an outstandingly flexible male solo", "Sydney Morning Herald"],
    ["Josh Mu is a powerfully agile dancer", "Daily Review"],
  ],
  email: "hello@joshmu.com",
  social: [
    ["Facebook", "https://www.facebook.com/josh.mu"],
    ["Instagram", "https://www.instagram.com/joshmu"],
    ["Twitter", "https://www.twitter.com/josh_mu_"],
  ],
};
window.H = {
  esc: (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"),
  company: ([n, u]) =>
    u ? `<a href="${u}" target="_blank" rel="noopener">${H.esc(n)}</a>` : H.esc(n),
  companies: () => C.companies.map((c) => `<li>${H.company(c)}</li>`).join(""),
  social: () =>
    C.social.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(" "),
  mail: () => `<a class="mail" href="mailto:${C.email}">${C.email}</a>`,
  // Poster first; Vimeo only loads after a press.
  film: (poster) =>
    `<div class="film"><button type="button" class="play" style="background-image:url(${poster})"><span>Play ZERO</span></button></div><a class="vimeo" href="https://vimeo.com/456437416" target="_blank" rel="noopener">Watch on Vimeo</a>`,
};
document.addEventListener("click", (e) => {
  const b = e.target.closest(".play");
  if (!b) return;
  e.stopPropagation();
  b.parentNode.innerHTML = `<iframe title="ZERO trailer" src="https://player.vimeo.com/video/456437416?autoplay=1&byline=0&portrait=0" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
});
window.REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
