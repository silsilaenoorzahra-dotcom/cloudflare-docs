## 2026-06-19 - [Dynamic ARIA labels for transient UI states]
**Learning:** For actions like "Copy to clipboard" that provide visual feedback (e.g., changing text to "Copied!"), it is critical to also update the `aria-label` temporarily. Screen reader users often miss the transient visual change, so explicitly updating the label ensures they receive the same confirmation as sighted users.
**Action:** Always pair visual state changes (like success confirmations) with corresponding ARIA attribute updates (e.g., `aria-label` or `aria-describedby`) and revert them after the state expires.
