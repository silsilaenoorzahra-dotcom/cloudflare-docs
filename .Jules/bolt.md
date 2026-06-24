## 2025-02-14 - Redundant O(N) operations in catalog components

**Learning:** In catalog-heavy components like `FieldCatalog` and `DirectoryCatalog`, expensive data transformations (sorting, mapping, and filtering) were being performed on every render. This includes re-renders triggered by keystrokes in search inputs, leading to unnecessary O(N log N) or O(N) work on every character typed. Additionally, calling `.sort()` directly on props mutates the underlying data, which is an anti-pattern in React and can lead to unpredictable behavior.

**Action:** Wrap data transformations in `useMemo` and ensure sorting is performed on a copy of the array (e.g., `[...data].sort()`).

### Theoretical Complexity Analysis (FieldCatalog):
- **Before Optimization:**
    - `mapped` (Sort): O(N log N) - Every render (and mutates props)
    - `categories` (Extract/Sort): O(N*M + K log K) - Every render
    - `fieldList` (Filter): O(N) - Every render
- **After Optimization:**
    - `mapped`: O(N log N) - Only when `fields` prop changes
    - `categories`: O(N*M + K log K) - Only when `fields` prop changes
    - `fieldList`: O(N) - Only when `fields` or `filters` change
