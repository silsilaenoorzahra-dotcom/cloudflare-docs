## 2025-05-15 - Optimize ModelCatalog filtering and rendering
**Learning:** React catalog components with many items and frequent re-renders (like from a search input) benefit significantly from pre-calculating display metadata and using Set-based filtering. Pre-calculating hrefs and display names in a `useMemo` block avoids $O(N)$ string operations during the final filter/render phase.
**Action:** Always pre-process raw data into a flattened, display-ready structure before filtering, and convert array-based active filters into Sets for $O(1)$ lookups.
