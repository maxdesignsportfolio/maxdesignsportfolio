# Charles Maxwell — Portfolio Redesign

A deployment-ready reform of the supplied portfolio files.

## Creative-direction pass

- Removed the portrait entirely from desktop and mobile.
- Rebuilt the hero around oversized name typography, the supplied monogram, a responsive registration grid and a pointer-reactive geometric field.
- Reframed the homepage projects as four differently composed editorial features instead of repeated cards.
- Turned the mobile work and project galleries into touch-friendly horizontal narratives with scroll snapping rather than a plain desktop stack.
- Reworked category pages around alternating editorial layouts, persistent project metadata and deliberate image-size variation.
- Removed the permanently animated grain and always-running custom cursor loop; motion now runs only when it carries feedback.
- Increased label and body-copy sizes, tightened display typography, and standardized spacing and interaction timing.
- Added an About/Profile section using only information supported by the original portfolio.
- Preserved 3+ years experience, Adobe Illustrator, 20K+ followers, existing contact channels and social links.
- Preserved all supplied portfolio media: 21 branding visuals, 12 posters, 4 album covers, Leadroitt campaign video/mockup and 3 tech campaign visuals.
- Preserved the two existing YouTube Music links.
- Consolidated the former duplicated desktop/mobile DOM into one responsive implementation.
- Consolidated shared interactions into `script.js` and the visual system into `style.css`.
- Added reduced-motion behavior, lazy image loading, throttled pointer/scroll feedback, intersection-based reveal animation and viewport-aware video playback.
- Updated the Leadroitt video to the supplied Cloudinary video URL and used the supplied versioned monogram URL throughout.

## Production QA pass

- Checked the responsive type and layout rules against 1920, 1440, 1024, 768, 430, 390 and 360 pixel viewport widths.
- Added safe display-type limits for the hero, contact heading and all four homepage project titles to prevent clipping.
- Moved 1024px layouts to the tablet navigation state and corrected mobile-menu header contrast.
- Added a skip link, fixed-header anchor offsets, modal focus containment, inert background states and keyboard focus restoration.
- Added accessible labels for swipeable galleries and preserved visible focus states across links and controls.
- Limited hover motion to hover-capable devices and increased mobile tap targets.
- Made reveal content progressively enhanced so project work remains visible if JavaScript fails.
- Changed campaign video playback to viewport-controlled playback with native controls and reduced-motion protection.
- Added automatic Cloudinary format/quality optimization and a 1600px delivery cap for raster portfolio media.
- Standardized email links on a portable `mailto:` action and removed the external Gmail-compose dependency.

## Files to deploy

- `index.html`
- `branding.html`
- `posters.html`
- `album.html`
- `marketing.html`
- `style.css`
- `script.js`

## Important

The project images and campaign video still use the same Cloudinary URLs from the supplied site. Contact links also remain the same as the original files.
