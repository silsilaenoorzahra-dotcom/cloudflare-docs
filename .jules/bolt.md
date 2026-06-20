## 2025-05-15 - Catalog-heavy page optimization
**Learning:** For pages with large grids or lists (like model or agent catalogs), combining React memoization with lazy image loading yields the best performance results. Memoization reduces the CPU overhead of filtering and sorting large datasets, while `loading="lazy"` and `decoding="async"` ensure that images don't block the main thread or waste bandwidth on off-screen content.
**Action:** Always check catalog-like components for redundant data transformations in the render loop and missing image loading optimizations.
