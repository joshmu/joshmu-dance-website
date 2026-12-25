# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Josh Mu's dance portfolio website built with Next.js (App Router), TypeScript, and Tailwind CSS. It's one page of text that unfolds: visitors press words to open more of a sentence, or drag a slider to make the whole text longer or shorter, while one large picture changes to match.

Domain terms (Fold, Dial, Stage, Contact, Critic review, Company) are defined in `CONTEXT.md`.

## Development Commands

```bash
# Install dependencies
pnpm install

# Start development server (Turbopack)
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start

# Validation
pnpm run typecheck        # TypeScript type checking
pnpm run lint             # Oxlint linting
pnpm run lint:fix         # Oxlint with auto-fix
pnpm run format           # Oxfmt auto-format
pnpm run format:check     # Oxfmt check (no write)
pnpm run lint:md          # Markdown linting
pnpm run lint:knip        # Dead code detection
pnpm run validate         # Run typecheck + lint + format:check

# Tests (Vitest + React Testing Library, jsdom)
pnpm test                 # Watch mode
pnpm run test:run         # Single run
```

## Architecture & Structure

### Routing Pattern

- Uses Next.js App Router (migrated from Pages Router)
- One route, statically rendered. All text is in the HTML, so it reads in full without JavaScript and in print

### Component Organization

```text
src/
├── content/
│   ├── copy.ts        # All text, as sentences made of Folds. Edit this to change the copy
│   └── pictures.ts    # Pictures, with alt text, focal point and credit
└── components/
    ├── Unfold/        # The page: which Folds are open, the Dial, holding the pressed word still
    ├── Stage/         # The large picture
    ├── Film/          # ZERO, which loads Vimeo only on play
    └── Footer/
```

### Changing the copy

- Edit `src/content/copy.ts`. `copy.test.ts` holds the full wording and the shut wording; update those with it
- The tests check every combination of open and shut for broken joins, but not grammar. Read each new Fold both ways
- A Fold's `word` is its identity, so it has to be unique

### Pictures

- `public/assets/*.jpg` are the originals. The page uses the smaller copies in `public/assets/web/`
- `web/forearm_pg.webp` is cropped so its room lines up with `web/falling_pg.webp`. Keep their framing identical

### Path Aliases

TypeScript path aliases are configured for clean imports:

- `@/components/*` → `src/components/*`
- `@/content/*` → `src/content/*`

### Styling Architecture

1. **Tailwind CSS** for utility classes
2. **SCSS** for what utilities can't do: Folds, the Stage, the Dial, print and no-script (`app/globals.scss`)
3. **CSS Variables** for theming: `--text`, `--background`, `--accent`. Light and dark follow the visitor's system setting

### State Management

- `Unfold` holds one list of open words; `openFolds.ts` has the pure functions that change it
- No external state management libraries

## Environment Variables

None required.

## TypeScript Configuration

- TypeScript strict mode is **disabled** (`strict: false`)
- Only `strictNullChecks` is enabled
- JSX files use `.tsx` extension
- Path aliases configured in `tsconfig.json`

## Validation & Quality

### Linting & Formatting

- **Oxlint** (replacing ESLint) — Rust-based linter, 50-100x faster. Plugins: typescript, react, nextjs, react-perf. Config in `.oxlintrc.json`
- **Oxfmt** (replacing Prettier) — Rust-based formatter, 100% Prettier-compatible

### Pre-commit Hooks

Husky + lint-staged enforce quality on every commit:

- **pre-commit**: oxfmt and oxlint --fix, markdownlint (staged files), then full typecheck
- **commit-msg**: commitlint validates conventional commit format

### Commit Convention

All commits must follow `type(scope): description` format. Scope is **required**.

Common types: `feat`, `fix`, `chore`, `docs`, `ci`, `refactor`, `style`, `test`

### CI/CD (GitHub Actions)

9 parallel jobs on push to `main` and PRs:

| Job           | Tool                      | Blocking          |
| ------------- | ------------------------- | ----------------- |
| Lint          | Oxlint                    | Yes               |
| Format        | Oxfmt                     | Yes               |
| Typecheck     | tsc --noEmit              | Yes               |
| Commitlint    | @commitlint/cli (PR only) | No (not in gate)  |
| Unit Tests    | Vitest                    | Yes               |
| Markdown Lint | markdownlint-cli2         | Yes               |
| Secret Scan   | Gitleaks (CLI binary)     | Yes               |
| Dead Code     | Knip                      | Yes               |
| Dep Audit     | pnpm audit (critical)     | Yes               |

Stable gate job (`ci-status`) fails when any blocking job fails; use it for branch protection. There is no build job: Vercel builds and deploys `main`, so run `pnpm build` locally before pushing.

### Markdown Linting

markdownlint-cli2 with config in `.markdownlint-cli2.jsonc`. Disabled rules: MD013 (line length), MD033 (inline HTML), MD041 (first-line heading).

## Known Issues & Notes

- Tests use Vitest with React Testing Library in jsdom, which has no layout: check scrolling and wrapping in a browser
- The project uses pnpm (migrated from npm)
- Next.js 16 with App Router
- Turbopack enabled for faster development builds

## Development Patterns

- Components are organized by feature with each component in its own folder
- Responsive layout uses CSS media queries, not JS
- Metadata lives in `app/layout.tsx`
