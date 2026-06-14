# CRXJS Monorepo Asset Reproduction

Minimal pnpm monorepo that reproduces a CRXJS/Vite browser extension app importing a React component from a non-built workspace package. The package component imports image assets from its own source tree.

## Structure

- `apps/extension`: CRXJS + Vite + React browser extension app with a popup and content script.
- `packages/shared-assets`: source-only workspace package with image assets and a React component.

## Commands

```sh
pnpm install
pnpm dev
pnpm build
```

The popup and content script both import `AssetCard` from `@repro/shared-assets`, and `AssetCard` imports local files from `packages/shared-assets/src/assets`.

## Current Reproduction

With `@crxjs/vite-plugin@2.6.1` and `vite@8.0.16`:

- `pnpm build` succeeds.
- `pnpm dev` starts Vite, then crashes while CRXJS handles the shared package SVG asset.

The failing path is incorrectly rooted under the extension app:

```text
apps/extension/@fs/Users/benhao/Desktop/code/repro-crxjs-monorepo-assets/packages/shared-assets/src/assets/badge.svg
```

The actual file exists at:

```text
packages/shared-assets/src/assets/badge.svg
```
