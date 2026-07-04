## 2025-07-04 - React Catalog Filtering Bottlenecks
**Learning:** Found that creating `Set` objects and mapping arrays inside a `.filter()` callback for a large list (N=180+) causes significant performance degradation as it transforms an O(N) operation into effectively O(N*M) with high constant factor overhead due to GC pressure and redundant object creation.
**Action:** Always prepare filter lookup sets and pre-calculate model display properties using `useMemo` outside the filtering/sorting logic to ensure stable, high-performance catalog interactions.
