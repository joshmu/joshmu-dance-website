# My Dance & Yoga Website

Feel free to get in touch or fly me some feedback.

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 6
- [Tailwind CSS](https://tailwindcss.com/)

## Development

```bash
pnpm install          # Install dependencies
pnpm run dev          # Dev server (Turbopack)
pnpm run build        # Production build
pnpm run validate     # Run typecheck + lint + format check
```

## Quality Tooling

- **Oxlint** + **Oxfmt** for linting and formatting (Rust-based)
- **Husky** + **lint-staged** for pre-commit hooks
- **Commitlint** enforcing `type(scope): description`
- **markdownlint-cli2** for documentation quality
- **GitHub Actions CI** with 8 parallel jobs + gate
- **Gitleaks** for secret scanning
- **Dependabot** for GitHub Actions updates
