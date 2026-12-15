# Releasing a project as open-source

Open-source is where our projects start, wherever we can. Before a private repository goes public, go through this list. It keeps our users, our servers and our team safe, and it makes the project easy for others to use.

## Before you publish

- [ ] **Pick a license.** Add a `LICENSE` file that the Open Source Initiative approves, and mention it in the README. Copyleft licenses such as the GPL-3.0 or AGPL-3.0 fit most of our projects.
- [ ] **Remove secrets.** No keys, tokens, passwords or `.env` files in the code or anywhere in the git history. If one was ever committed, replace it and start from a clean history.
- [ ] **Remove private details.** Delete internal paths, server addresses, staff names, private codenames and anything else that is not meant to be public.
- [ ] **Remove telemetry.** Our projects do not track people. Take out any analytics, trackers or third-party calls the project does not need.
- [ ] **Check what you depend on.** Make sure every dependency has a license that works with yours, and credit the ones that ask for it.

## What every public repository needs

- [ ] A README that says what the project is, how to run it and where to get help.
- [ ] A `CONTRIBUTING.md`, only if the project needs rules beyond our [default guidelines](CONTRIBUTING.md).
- [ ] Private vulnerability reporting turned on in the repository settings.
- [ ] A short description that starts with a capital letter and ends with a period.
- [ ] Issue forms and a pull request template, which come from this repository unless the project has its own.
- [ ] At least one maintainer who answers issues and pull requests.

## After you publish

- Add the project to [flibat.com/projects](https://www.flibat.com/projects). It appears there on its own once the repository is public.
- Open a few small, well explained issues so newcomers have somewhere to start.
- Watch the Security tab and reply to reports quickly.
