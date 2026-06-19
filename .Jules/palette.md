## 2025-05-14 - Improve YouTube component accessibility
**Learning:** Hardcoded titles in iframe components (like YouTube embeds) can mislead screen reader users if they don't match the actual content. Ensuring consistency across similar components (e.g., `YouTube.astro` and `Stream.astro`) helps maintain high accessibility standards across the entire documentation site.
**Action:** Always prefer using a dynamic title prop for iframes, and provide a sensible fallback that includes the content's unique identifier if no title is provided.
