# Contributing

Thank you for helping out. We welcome code, documentation, translations, bug reports and ideas.

> [!NOTE]
> A repository with its own `CONTRIBUTING.md` follows that file. This one is the default for everything else.

## Before you start

- Ask questions and get help on the [Discord server](https://www.flibat.com/discord). GitHub issues are for development, not support.
- Search the existing issues and pull requests first.
- Looking for somewhere to start? Browse the open issues on any repository, or ask on Discord.
- Planning a big change? Open an issue or ask on Discord first, so nobody spends time on something we cannot merge.
- Read the repository's own README and `.rules` file, if it has one. They cover how to run and check the project.
- Be kind. Our [Code of Conduct](https://github.com/FlibatsUniverse/.github/blob/main/CODE_OF_CONDUCT.md) applies everywhere.

## Reporting bugs and suggesting features

Open an issue and fill in the form. Give a clear title, the steps to reproduce the problem and what you expected to happen. Suggest features by explaining the problem you want solved.

Report security problems privately, as described in the [security policy](https://github.com/FlibatsUniverse/.github/blob/main/SECURITY.md).

## Pull requests

1. Fork the repository and create a branch from the branch the project asks for. This is usually `main`.
2. Keep the change small and focused on one thing.
3. Add or update tests and documentation where they apply.
4. Run the project's checks and make sure they pass.
5. Open the pull request and fill in the template.

Never force-push `main`.

## Conventional Commits

Use [Conventional Commits](https://www.conventionalcommits.org) for commits and pull request titles:

```text
feat(projects): add a filter for archived projects
fix(nav): keep the menu on one line on small phones
docs(readme): describe the content folders
ci(deps): pin action versions
```

The format is `type(optional-scope): description`. Types include feat, fix, docs, style, refactor, perf, test, build, ci, chore and revert. Use `!` or a `BREAKING CHANGE:` footer for breaking changes.

## Code

- Use TypeScript unless the project uses another language, and avoid `any` and unused imports.
- Follow the repository's linter and formatter settings.
- We prefer [Bun](https://bun.sh). Check the project's README for its exact commands.
- Keep environment variables in a local `.env` file and never commit them.
- Do not add telemetry, trackers or analytics.

## Translating

Help more people use our projects by translating them on [Crowdin](https://crowdin.com/profile/ItzFlibat).

## Licensing

By contributing, you agree that your changes are licensed under the same license as the project you are contributing to. Code in a proprietary repository stays private, so do not share or publish it elsewhere.

## AI assistance

Tell us which tool you used and how much of the change it wrote. You own everything you submit, so review it, understand it and check that it works before you open the pull request. Keep issues and pull request descriptions short and relevant.
