## 2026-07-01 - [ModelCatalog filtering optimization]
**Learning:** In React catalog components, performing expensive operations like `new Set()`, `.map()`, and `.toLowerCase()` inside a `.filter()` callback for every item in a large list (O(N*M)) is a significant bottleneck. Moving these operations outside the loop reduces complexity to O(N+M).
**Action:** Always pre-calculate filter Sets and normalized search terms outside the iteration loop when filtering large datasets in React components.
