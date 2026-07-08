# Bolt's Journal - Critical Learnings Only

## 2026-07-08 - Model Catalog Optimization Pattern
**Learning:** In catalog-heavy React components (like `ModelCatalog`), performing string manipulations (like `.split("/").at(-1)`) and metadata lookups (like `authorData[id]`) inside the `.filter` or render loop creates a significant bottleneck as the dataset grows. Memoizing the data mapping into a "pre-processed" array of objects containing all display-ready strings and boolean flags drastically improves filter responsiveness.
**Action:** Always pre-calculate display names, author information, and status flags (beta, pinned) into a memoized `processedData` array before filtering or rendering long lists.
