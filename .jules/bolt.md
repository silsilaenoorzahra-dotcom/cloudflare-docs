## 2025-05-15 - Memory constraints in large Astro projects
**Learning:** Development and build tasks for this repository (5400+ pages) require increased Node.js heap space to avoid OOM errors.
**Action:** Always set `export NODE_OPTIONS="--max-old-space-size=4096"` (or higher) when running `pnpm dev` or `pnpm build` in this environment.

## 2025-05-15 - Avoid Prop Mutation in React
**Learning:** Found an anti-pattern in `FieldCatalog.tsx` where `props.fields.sort()` was called directly. This mutates the parent state/props and can cause unexpected re-renders or stale data.
**Action:** Always perform sorting on a copy of the array (e.g., `[...data].sort()`) within a `useMemo` hook.

## 2025-05-15 - Catalog Memoization
**Learning:** Components like `FieldCatalog`, `DirectoryCatalog`, and `ModelCatalog` perform O(N) or O(N log N) operations on every keystroke during search.
**Action:** Wrap filtering and sorting logic in `useMemo` to ensure these operations only run when the search query or raw data actually changes.
