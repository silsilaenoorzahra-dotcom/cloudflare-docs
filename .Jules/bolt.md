## 2025-02-12 - Optimizing React Catalog Components
**Learning:** Catalog components with many items and multiple filters suffer from O(N*M) complexity when filter criteria are processed inside the `.filter` loop (e.g., creating a Set of selected authors for every model). Additionally, performing string manipulations or object transformations during every render blocks the main thread.
**Action:**
1. Create filter lookup `Set`s outside the `.filter` callback to achieve O(N+M) complexity.
2. Wrap expensive data transformations (like parsing dates or splitting strings) in a `useMemo` block that prepares a "mapped" version of the data once.
3. Move helper functions that don't depend on component state outside the component scope to maintain stable references.
