# blessanmathew.com

Use [mise](https://mise.jdx.dev/) to install Node.js LTS and pnpm. Run these
commands from the project root after reviewing `mise.toml`.

```sh
mise trust
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm dev
```

With mise activated in your shell, you can run `pnpm` directly. The
`packageManager` field selects the exact pnpm release. Commit changes to
`pnpm-lock.yaml` alongside dependency updates.

- `pnpm test` runs the tests.
- `pnpm audit` checks the dependency tree for known vulnerabilities.
- `pnpm build` builds the site and `pnpm start` serves the production build.

Run `mise upgrade node` to refresh the local LTS release. When the LTS major
changes, review `engines.node` in `package.json` so Vercel uses the same major.
