# Contributing to the portfolio

Use short-lived task branches created from `main` and merge them back into `main` through GitHub pull requests (PRs). Keep each PR focused on one change a reviewer can verify independently. A branch name and a clear PR description are enough to start work. Link a GitHub Issue when the work already has one.

## 1. Choose the target repository and name the branch

Personal content belongs in the member’s fork. Improvements that benefit all portfolios, such as a keyboard navigation fix or a reusable project card, can go back to the template. Choose the target before branching so a template PR includes only the intended changes.

Use `<type>/<short-description>` with a short, lowercase kebab-case description.

| Branch type | Purpose                           | Example                        |
| ----------- | --------------------------------- | ------------------------------ |
| `feature`   | Add a feature                     | `feature/contact-vcard`        |
| `bugfix`    | Fix a bug                         | `bugfix/project-anchor-focus`  |
| `refactor`  | Restructure existing code         | `refactor/shared-project-card` |
| `docs`      | Update documentation              | `docs/fork-setup`              |
| `chore`     | Maintain configuration or tooling | `chore/prettier-tailwind`      |

For a change in your own repository, start from its latest `main`:

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/contact-vcard
```

For a contribution **from a personalized fork back to the template**, use `origin` for your fork and `upstream` for the template. Configure the template URL as `upstream` once. Start your contribution from the template’s current history:

```sh
git fetch upstream
git switch --no-track -c bugfix/project-anchor-focus upstream/main
```

Push the task branch to `origin` in either case. When opening the PR, select the intended repository’s `main` as the base and your task branch as the compare branch.

## 2. Switch branches with unfinished work

Use `git switch` to change branches. If you need to set aside local edits, the following example includes newly created files in the stash:

```sh
git stash push -u -m "WIP: contact vCard"
git switch main
```

When ready to resume, switch back to the original task branch and restore its stash. Check `git stash list` first if you have saved several sets of changes.

```sh
git switch feature/contact-vcard
git stash pop
```

## 3. Write commit messages

Use `<type>(<scope>): <short-description>`. Omit the parentheses when the scope is unnecessary. Use the same format for the PR title and final squash commit. The description may be in English or Vietnamese.

| Commit type        | Use                                                                 |
| ------------------ | ------------------------------------------------------------------- |
| `feat`, `fix`      | Add a feature or fix a bug.                                         |
| `refactor`, `perf` | Restructure code while preserving behavior, or improve performance. |
| `docs`, `test`     | Update documentation or tests.                                      |
| `style`, `chore`   | Apply formatting-only edits, or maintain tooling and configuration. |

Choose a scope that identifies the affected area, such as `home`, `projects`, `about`, `contact`, `motion` or `build`. For a breaking change, use `!` before the colon and explain the migration in the PR.

```text
feat(contact): add a downloadable vCard
fix(home): giữ tên dự án dễ đọc khi bật giảm chuyển động
perf(motion): pause the shader when the hero leaves the viewport
docs: explain how to deploy a fork
```

## 4. Follow the portfolio conventions

| Area                     | Convention                                                                                                                                                                                                                                                                                    |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Formatting and linting   | Run `pnpm format` for formatting and Tailwind class order. Use the repo’s Next.js Core Web Vitals and TypeScript ESLint presets. Scope any rule exception to the affected code and explain why it is needed.                                                                                  |
| Naming and content       | Use PascalCase for React components and a `use` prefix for hooks. Keep personal information in `src/content/profile.ts` and project entries in `src/content/projects.ts`. The footer, Contact page and vCard share the same contact data.                                                     |
| Next.js App Router       | Use Server Components for page content. Place `"use client"` on the interactive component that needs browser APIs, event handlers or Motion hooks. Use `next/link` for internal routes, `<a>` for external URLs, email and downloads, and `next/image` for portraits and project screenshots. |
| Navigation and SEO       | Give each page its own title and description. Render project names and descriptions in the initial HTML. Keep project anchor IDs stable for incoming links and preserve `/contact` as the destination printed on NFC cards.                                                                   |
| Motion and accessibility | For a scrub animation, check forward scroll, a pause midway and reverse scroll. Provide a readable reduced-motion layout. Keep links usable by keyboard and touch, give them a visible focus state, and let pointer events pass through decorative overlays.                                  |

## 5. Rebase and resolve conflicts

Before opening a PR, bring the task branch up to date with the **target repository’s** `main`. For a PR within your own repository:

```sh
git fetch origin
git rebase origin/main
```

For a PR from a fork into the template, run `git fetch upstream` and `git rebase upstream/main` on the task branch.

If Git reports conflicts, use `git status` to find the files. Resolve each conflict, stage the resolved file with `git add`, then run `git rebase --continue`. To return to the state before the rebase, run `git rebase --abort`.

Coordinate with collaborators before rebasing a branch they also use. For a personal task branch already published, inspect any remote changes before replacing its history. If branch policy permits the update, use `git push --force-with-lease` on that task branch.

## 6. Open a pull request

Review `git diff` and `git diff --staged` before committing. For the first push of a new task branch, run `git push -u origin HEAD`. Use the PR title for the change type and scope. In the description, give reviewers the context and checks they need.

```markdown
## What changed and why?

Briefly explain the change and who it helps.

## How was it checked?

- Automated checks and results:
- Route, device or interaction tested:
- Screenshot or short recording for a visual change:

## Related issue (optional)

<!-- If relevant, replace this comment with the actual issue reference. -->
```

Omit the issue section when there is no issue. Use `Closes #123` for an issue this PR resolves, or `Related to #123` when it should stay open. For UI work, show the affected desktop or mobile layout. A short recording is useful for scroll or pointer interactions.

## 7. Verify, squash and clean up

- Run `pnpm check` for lint, types and formatting. Verify the production build with `pnpm build` or a successful Vercel build for the same commit.
- Test the changed behavior. For a project anchor, open the URL directly and follow the link from Home. For a vCard, open `/contact` on a phone and verify the name and email in the imported contact. For navigation or motion changes, try the keyboard and reduced-motion setting.
- Address review comments and satisfy any checks or approvals configured on the target repository. During the solo demo, the author can verify the PR against the same checklist.
- **Squash and Merge** into the target repository’s `main`. Use a meaningful squash title, delete the merged task branch and update the local target branch before starting the next task.
