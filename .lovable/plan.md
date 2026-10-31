# ABDI X CODE — Premium Studio Redesign

A full public-site elevation to award-level digital-agency craft: cinematic hero with CSS-3D floating interface mockups, editorial typography, scroll-driven storytelling, and a mobile-first build. No new dependencies — everything runs on CSS 3D transforms, one lightweight canvas particle field, and the existing motion system. The electric-blue / deep-navy identity, day–night theming with the two logos, admin panel, Lovable Cloud data, and all routes stay untouched.

## 1. Design system upgrades (src/styles.css)

- Refine tokens: keep electric blue as primary, add a silver/steel secondary accent and richer blue gradient ramps for both day and night themes.
- Typography: larger editorial scale — fluid `clamp()` display sizes, tighter display tracking, wider mono-label rhythm. Chakra Petch / Inter / JetBrains Mono stay.
- New utilities: `magnetic-btn` (magnetic cursor pull), `parallax-layer`, `tilt-card` (pointer-driven 3D tilt), `text-reveal` (staggered word/line reveal), `browser-mock` (3D floating browser-window frame), custom scrollbar, section-connector line.
- Extend the motion system: scroll-progress-linked transforms, cinematic entrance choreography for the hero, everything gated behind `prefers-reduced-motion`.

## 2. Homepage — complete rebuild (src/routes/index.tsx)

New section order:

1. **Cinematic hero** — full-viewport. Headline "WEBSITES THAT EARN ATTENTION. AND KEEP IT." as huge editorial type with staggered line reveals; supporting copy "We build distinctive digital experiences for businesses that refuse to blend in." Buttons: [ EXPLORE OUR WORK ] and [ START A PROJECT ] with magnetic hover. Behind it: a CSS-3D scene of floating browser-window mockups (real screenshots/admin portfolio images, slow drift + pointer parallax), a canvas particle field, atmospheric gradient lighting, circuit-grid depth layers, and a scroll-linked camera drift. Copy stays admin-editable via `site_content` hero keys (new keys seeded).
2. **Showreel** — existing promo video, restyled as a cinematic wide frame with edge lighting.
3. **Services** — replace the card grid with a full-width interactive index list: 01 Website Design & Development · 02 E-commerce Experiences · 03 Landing Pages · 04 Web Applications · 05 UI/UX Design · 06 Digital Brand Experiences. Large numbered typography, hover expands a row with an animated preview strip; mobile becomes an elegant stacked accordion-like list. Numbers/copy seeded into `site_content` and still admin-editable.
4. **Selected work** — premium case-study presentation: large browser-mockup frames with parallax images and hover device-frame tilt (one big feature + supporting grid), fed from the existing `products` query (featured portfolio items). Empty state still prompts from admin.
5. **Process** — DISCOVER → DESIGN → DEVELOP → LAUNCH as a scroll-driven journey: a vertical/horizontal progress line that draws itself as you scroll, each stage revealing with a staggered animation.
6. **Brand statement** — "YOUR BUSINESS DESERVES MORE THAN JUST A WEBSITE." as an oversized typographic moment with the supporting line, revealed word-by-word on scroll.
7. **Stats bar** — kept, restyled as animated count-up numbers (existing admin-editable values).
8. **Testimonials** — kept, admin-editable, restyled as a marquee/editorial quote layout.
9. **Final CTA** — "HAVE AN IDEA? LET'S BUILD IT." with "Tell us what you're imagining. Let's turn it into something people remember." and [ START YOUR PROJECT ] → /contact, plus the existing WhatsApp link. Closing atmospheric background.

## 3. Shared chrome

- **Header**: slimmed, cinematic — transparent over hero that gains blur/solid on scroll, refined logo lockup (day/night logos kept), animated underline nav, magnetic Start-a-Project button, polished mobile menu (full-screen overlay, staggered items).
- **Footer**: restyled with a large brand wordmark, hairline dividers, hover-illuminated links, same contact data.
- **Preloader**: kept (2.2s, logo + "ABDI X CODE" + sweep), polished exit choreography into the hero entrance.
- **ScrollReveal / PageTransition**: kept and extended with the new reveal utilities.

## 4. Other public pages (same design language)

- `/services`, `/portfolio`, `/projects`: new editorial page headers (huge type + rule lines), work items rendered in the new case-study/browser-mock presentation.
- `/about`: restyled founder section (real badge logo in the portrait panel), principles grid in the new card language.
- `/contact`: restyled form (edge-cut fields, magnetic submit) and contact cards; form logic and WhatsApp/email/phone data unchanged.
- `/products/$slug` detail: restyled to match (hero image treatment, refined info layout).

## 5. Performance & mobile

- Mobile-first: fluid type via clamp(), 3D hero layers reduce to two lightweight layers on small screens, canvas particles capped and disabled on `prefers-reduced-motion` / low-end detection, no horizontal overflow, lazy-loaded images.
- Existing real portfolio/admin images reused; no invented clients, awards, or results.

## 6. Preserved

All routes, admin panel and its data model, auth, chat widget, WhatsApp FAB, Lovable Cloud integrations, `site_content` editability (new homepage keys seeded so the studio copy can be tuned from the admin panel), contact details, both theme logos, reduced-motion accessibility.

## Verification

- Build + typecheck clean; console clean in preview.
- Playwright pass: desktop and 384px mobile — hero scene renders, buttons navigate, all sections render in order, no horizontal overflow.
- Reduced-motion check: animations collapse gracefully.
