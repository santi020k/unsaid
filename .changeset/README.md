# Release notes

Run `pnpm changeset` for changes that affect users. Select the affected packages
and describe what changes for users. Review the plan with `pnpm run release:status`.

The release workflow prepares a version pull request from changes on `main`.
To prepare the same changes locally, use `pnpm version-packages` and check the
result with `quality release sync --check`. Deployment stays in the existing workflows.
