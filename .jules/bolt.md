## 2026-06-29 - O(N*M) lookup in filter loop
**Learning:** In React catalog components, creating a `Set` for filter lookups inside a `.filter()` callback results in O(N*M) complexity (where N is the number of items and M is the number of filter criteria).
**Action:** Always lift `Set` creation out of the filter loop but keep it inside the `useMemo` block to achieve O(N+M) complexity while maintaining reactivity.
