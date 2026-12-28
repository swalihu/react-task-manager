# Contributing Guide

Thank you for contributing to react-task-manager! This guide explains how to set up the project locally and how to contribute changes.

## Table of Contents

- [Local Development Setup](#local-development-setup)
- [Contribution Workflow](#contribution-workflow)
- [Code Quality](#code-quality)
- [Testing](#testing)
- [Commit Conventions](#commit-conventions)

## Local Development Setup

### Prerequisites

- Node.js 20 or later
- npm (comes with Node.js)

### Installation

```sh
# Clone the repository
git clone https://github.com/swalihu/react-task-manager.git
cd react-task-manager

# Install dependencies
npm install
```

### Available Scripts

| Script            | Purpose                                           |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server (http://localhost:5173) |
| `npm run build`   | Build for production (`dist/`)                    |
| `npm run lint`    | Run ESLint                                        |
| `npm run format`  | Check formatting with Prettier                    |
| `npm run preview` | Preview the production build locally              |

### Verification

Before committing, run the full verification suite:

```sh
npm run lint        # ESLint
npx tsc --noEmit    # TypeScript type check
npm test            # Vitest test suite
npm run build       # Production build
```

## Contribution Workflow

1. **Create a branch** from `main` or `develop`:

   ```sh
   git checkout develop
   git pull origin develop
   git checkout -b feature/your-feature-name
   ```

2. **Implement your change** and add or update relevant tests.

3. **Run verification:**

   ```sh
   npm run lint
   npx tsc --noEmit
   npm test
   npm run build
   ```

4. **Commit** using Conventional Commits (see below).

5. **Push** your branch and open a pull request:

   ```sh
   git push origin your-branch-name
   ```

6. **Pre-commit hooks** (Husky + lint-staged) automatically run ESLint and Prettier on staged files before each commit.

## Code Quality

This project uses the following tools to maintain code quality:

| Tool       | Purpose              | Command            |
| ---------- | -------------------- | ------------------ |
| ESLint     | Linting              | `npm run lint`     |
| Prettier   | Code formatting      | `npm run format`   |
| TypeScript | Static type checking | `npx tsc --noEmit` |

All code must pass ESLint and Prettier checks before it can be committed (enforced by pre-commit hooks).

## Testing

Tests are written with **Vitest** and **React Testing Library**. Run the full test suite with:

```sh
npm test
```

When adding new features, include corresponding tests:

- **Unit tests:** Place in `src/**/__tests__/` next to the source file.
- **Integration tests:** Place in `src/__tests__/` for full user journeys (e.g., full task CRUD flow).

## Commit Conventions

This project uses [Conventional Commits](https://www.conventionalcommits.org/). Commit messages follow the format:

```
<type>: <description>
```

**Common types:**

| Type       | When to use                           |
| ---------- | ------------------------------------- |
| `feat`     | A new feature                         |
| `fix`      | A bug fix                             |
| `docs`     | Documentation changes                 |
| `test`     | Adding or updating tests              |
| `chore`    | Build/tooling/infrastructure changes  |
| `refactor` | Code refactor without behavior change |
| `perf`     | Performance improvement               |
| `ci`       | CI/CD configuration changes           |

**Examples:**

```
feat: add client-side routing with React Router
fix: prevent duplicate task IDs when creating tasks
docs: add component documentation and contributor guide
test: add unit tests for TaskForm validation
```

Each commit should represent a single logical change. Avoid bundling unrelated changes into a single commit.

## Pull Request Guidelines

- Ensure all checks pass (lint, typecheck, tests, build).
- Keep pull requests focused on a single topic.
- Update documentation if your change affects components, hooks, or user-facing behavior.
- Respond to review comments promptly.

## Code of Conduct

Please be respectful and constructive in all interactions. Follow the [Contributor Covenant](https://www.contributor-covenant.org/) code of conduct.

## Questions?

If you have questions about contributing, please open an issue on GitHub.
