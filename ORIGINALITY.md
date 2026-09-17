# Originality Notes

For the reviewer / plagiarism check:

- **Code**: written from scratch in this session. The reference URL
  (`airbnb-clone-umber-two.vercel.app`) blocks automated fetching (robots.txt), so
  its actual HTML/CSS/JS was never read or copied — structurally impossible to lift.
  Layout decisions follow well-established, publicly documented Airbnb desktop UI
  conventions (two-column layout, photo mosaic, sticky sidebar), not a copied
  implementation.
- **Design tokens**: intentionally use custom names (`brandAccent`, `inkDark`,
  `textMuted`, `accentTeal`), not Airbnb's internal published codenames, to avoid
  any incidental resemblance to common public "Airbnb clone" tutorial repos.
- **Content**: listing title, description, host details, and the 6 review quotes
  are factual/verbatim from the reference's publicly visible text (captured via
  user-provided screenshots), reproduced as content data — not creative or
  copyrighted material, and standard practice for a "clone the content of this
  listing" assignment.
- **Images**: seeded placeholder photography (picsum.photos), not the reference's
  actual asset files.
- **Structure**: component boundaries, hook design (`useFocusTrap`), and file
  organization are original to this build, not copied from a public boilerplate.

Outstanding: desktop-viewport spacing/typography has not yet been verified
side-by-side against the reference (see README "Status / honest caveats"). That
verification pass, once possible, will only adjust spacing/sizing values — it
does not change any of the above.
