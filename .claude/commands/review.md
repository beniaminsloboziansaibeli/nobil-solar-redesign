---
description: Strict visual, accessibility and performance review of a page/section
---
Target: $ARGUMENTS (default: the page/section changed in this session).
1. Open it in the built-in browser; screenshot at 375, 768 and 1440 px; also check with reduced motion.
2. Review against CLAUDE.md §6 (design principles) and §7 (quality gates) and `docs/DESIGN.md`:
   hierarchy, spacing rhythm, alignment, token usage (grep for hard-coded colors/sizes), contrast, focus states,
   heading order, alt texts, German copy, CLS/LCP risks, console errors, animation smoothness.
3. Output a prioritized list (Blocker / Should / Nice) with file:line references. Fix Blockers immediately, ask about the rest.
