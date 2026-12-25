const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/josh.mu" },
  { name: "Instagram", href: "https://www.instagram.com/joshmu" },
  { name: "Twitter", href: "https://www.twitter.com/josh_mu_" },
];

export const Footer = () => (
  <footer className="mt-[1.4em] flex flex-wrap gap-x-6 gap-y-1 text-base tracking-normal">
    <p>performer | choreographer | teacher</p>
    <ul className="flex gap-x-4">
      {SOCIAL.map(({ name, href }) => (
        <li key={name}>
          <a href={href}>{name}</a>
        </li>
      ))}
    </ul>
    <p>
      Developed by <a href="https://joshmu.dev">Josh Mu</a> © {new Date().getFullYear()}
    </p>
  </footer>
);
