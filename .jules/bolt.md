# Bolt's Journal - Critical Learnings

## 2025-05-15 - Catalog Component Memoization
**Learning:** Catalog components like `FieldCatalog` and `DirectoryCatalog` were performing O(N) operations (sorting, filtering, mapping) on every re-render, including those triggered by unrelated state changes like search input.
**Action:** Use `useMemo` for expensive data transformations in React components that handle large datasets or frequent re-renders.
