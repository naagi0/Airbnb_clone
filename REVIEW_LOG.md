# Review Log — code-quality-reviewer pass

Applied the checks defined in `.claude/agents/code-quality-reviewer.md` against the
codebase as it stood after the initial build. Findings and actions taken:

| # | Finding | File(s) | Severity | Action |
|---|---|---|---|---|
| 1 | `ListingBody.tsx` was 409 lines — over the ~250-line split threshold this agent defines | `components/ListingBody.tsx` | Medium | Split into `AboutSection`, `AmenitiesSection`, `ReviewsSection`, `LocationHostSection`, `NearbySection`. `ListingBody.tsx` is now a 17-line composer. |
| 2 | Review-card markup (avatar circle, star row, expand toggle) was duplicated between the inline review grid and the "all reviews" modal, both in the same file | `ReviewsSection.tsx` | Medium | Extracted a shared `ReviewCard` component with a `clampable` prop to cover both the truncated preview and the full-text modal usage. |
| 3 | Icon-mapping object (`iconMap`) was defined inline inside `ListingBody.tsx`, would have been duplicated again once split into sections | `ListingBody.tsx` → `icons.tsx` | Low | Extracted to `components/icons.tsx`, imported by `AboutSection` and `AmenitiesSection`. |
| 4 | `AmenitiesModal` and (new) `AllReviewsModal` did not use the shared `useFocusTrap` hook used by `PhotoTour`/`Lightbox` — inconsistent accessibility contract between overlay types | `ListingBody.tsx` (pre-split) | High | Both modals now use `useFocusTrap`, matching the Photo Tour/Lightbox pattern (focus trap, Escape-to-close, focus restore on close). |
| 5 | "Show all reviews" button had no handler — dead interactive element | `ListingBody.tsx` | High | Wired to a real modal (`AllReviewsModal`) showing all captured reviews. |
| 6 | Booking sidebar had a static date placeholder instead of the real two-month calendar grid visible in the reference | `BookingSidebar.tsx` / new `Calendar.tsx` | High | Built `Calendar.tsx`: real Oct/Nov 2026 month grids with a highlighted selected range, matching the reference's structure. |

## Not yet actionable (needs external input, not a code fix)
- Desktop-viewport spacing/typography still hasn't been verified against the
  reference — see README "Status / honest caveats." This review pass improves
  code structure and functional completeness; it cannot substitute for a visual
  diff against a desktop screenshot we don't yet have.
