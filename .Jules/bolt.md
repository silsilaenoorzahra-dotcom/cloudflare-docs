# Bolt's Journal - Performance Learnings

## 2025-05-15 - Catalog Memoization
**Learning:** In catalog-heavy components (DirectoryCatalog, FieldCatalog, ModelCatalog), expensive O(N) operations like filtering, mapping, and sorting were being performed on every re-render. This is particularly noticeable during search input updates.
**Action:** Use `useMemo` to memoize these transformations, ensuring they only re-run when the underlying data or filter state changes.
