## 2025-05-15 - [React Prop Mutation and Catalog Optimization]
**Learning:** Catalog components (FieldCatalog, DirectoryCatalog) were performing O(N log N) sorting and O(N) filtering/mapping on every re-render (e.g., every keystroke in search). Additionally, `FieldCatalog` was directly mutating props via `fields.sort()`.
**Action:** Use `useMemo` for expensive data transformations in catalog-heavy components. Always sort a copy of the array `[...data].sort()` to prevent prop mutation.
