# Contributing to TalentFlow AI

## Git workflow

- `main` contains production-ready, released code; merge into it only through an approved pull request.
- `develop` is the integration branch for the next release; create feature branches from it and target it with pull requests.
- Create focused branches using `feature/<name>`, for example `feature/candidate-search`.
- Keep branches current with `develop`, resolve conflicts locally, and delete the branch after its pull request is merged.

## Commits

Use Conventional Commits in the format `type: short imperative summary`.

- `feat`: new user-facing capability.
- `fix`: defect correction.
- `chore`: maintenance, tooling, or dependency work.
- `docs`: documentation-only change.
- `test`: test additions or changes.
- `refactor`: code restructuring with no intended behavior change.

Example: `feat: add candidate search filters`

## Pull requests

- Open PRs from `feature/<name>` into `develop`; promote `develop` to `main` only for releases.
- Keep each PR focused, describe its purpose and validation, and link the relevant work item.
- Ensure automated checks pass and request review before merging.
