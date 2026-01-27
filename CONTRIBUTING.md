# Contributing to Flibat's Universe
Thank you for your interest in contributing! Flibat's Universe welcomes all forms of contribution: code, documentation, translations, issue reports, ideas, and more.

> [!NOTE]  
> Unless a repository provides its own CONTRIBUTING.md, this file serves as the contribution guide for all Flibat's Universe projects.

---

## Code of Conduct
Everyone must follow our Code of Conduct. Be respectful and help keep our community safe and welcoming for everyone.

---

## Security & Code Use
- **No code or assets from Flibat's Universe repositories may be shared or published elsewhere. Treat all code as proprietary unless a project is explicitly open-source.**
- **Environment variables:** Must always be kept in local `.env` files and never leaked publicly.

---

## How to Contribute

### Bug Reports
- Please search existing issues before creating a new one.
- If it's a new issue, use a clear, descriptive title and provide all relevant information.
- Report security vulnerabilities privately by emailing [security@flibat.com](mailto:security@flibat.com).

### Feature Requests
- Open an issue with your enhancement idea and explain why it would be helpful.

### Pull Requests
1. **Fork the repository and create a branch from `main`.**
2. Add and update tests if appropriate.
3. Update documentation for any user-facing or API changes.
4. Ensure all tests and linters pass.
5. Submit your pull request!

---

## Local Development Quickstart
Most projects use one or more of the following, in this order of preference:

### Using bun (preferred)
```sh
bun install
bun run dev
```

### Using pnpm
```sh
pnpm install
pnpm dev
```

### Using yarn
```sh
yarn install
yarn run dev
```

Check the repository’s own README or docs for precise commands.

---

## Styleguides

### Commit Messages
- Use past tense in the summary line
- Begin the summary with a capitalized verb
- Do not include punctuation at the end of the summary
- Keep the summary line at 72 characters or fewer
- Reference related issues or PRs in the description if applicable
- (Optional) Add a description with bullet points below the summary for context

**Example:**
```
Added confessions module
- Added the /confess command and response logic
- Updated moderation permissions
- Refactored DM handling
```

### TypeScript
- Use TypeScript for all code unless specified otherwise.
- Avoid `any` types and unused imports.
- Adhere to the repository’s linting/prettier rules.

---

Thank you for helping build Flibat's Universe!
We appreciate your contributions! If you have any questions, feel free to reach out to the maintainers.
