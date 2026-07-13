# ALL4KiDS Website Conversion Guide
### From Artevolves / Astrowind → Bright, COPPA-Safe Kids Edutainment Hub

**Mission:** Positive, values-driven content promoting kindness, learning, curiosity, responsibility, STEM (with clean energy nods), creativity, and American values for kids ages 3–12 (with strong parent appeal).

**Tone:** Fun, uplifting, inclusive, non-toxic. Bright colorful 3D cartoon style. No ads targeting kids directly.

**Tech Stack:** Astro + Astrowind (your existing repo) + Tailwind CSS + Cursor AI + Grok.

This README is designed to be dropped into Cursor (or given to Grok) as the master instruction file. Copy the entire contents or the “Cursor Master Prompt” section into Cursor’s chat / Composer / .cursorrules.

---

## 1. Cursor Master Prompt (Copy-Paste This First)

```
You are an expert Astro + Astrowind developer helping convert my existing Artevolves GitHub repository into the official ALL4KiDS website.

Project Goal:
Turn the current Artevolves / Astrowind site into a bright, joyful, COPPA-compliant kids edutainment platform (ages 3-12) called ALL4KiDS. It should feel like a mix of DisneyNOW + Netflix Kids + educational playground — with horizontal content carousels, big friendly thumbnails, series hubs (starting with “Building America”), games section, parent zone, and strong brand consistency.

Brand Pillars (never deviate):
- Mission: Positive, values-driven content promoting kindness, learning, curiosity, responsibility, STEM, creativity, and American values.
- Visual Style: Bright, colorful 3D cartoon aesthetic. Use Baloo 2 (ExtraBold/Bold for headlines) and Nunito (body/UI). Flat white outlined “4” logo where appropriate.
- Differentiation: Education + entertainment + light patriotism / future-building (“kids building a better America”).
- Platforms: YouTube long-form, TikTok shorts, games, VR, future merch.

Key References:
- Logo: Use the flat single-color white version with outlined “4” (all4kids_logo_white.png style).
- Thumbnail style: Dark lower-third bar or frosted blur, Baloo 2 titles, outlined logo bottom-right (see the 4 options we created for Building America).
- Fonts: Baloo 2 for display/headlines, Nunito for body.
- Existing site to convert: My Artevolves Astrowind repo (structure already known: src/components, layouts, pages, navigation.js, config.yaml, Tailwind).

Core Tasks (do in this order):
1. Update branding: logo, colors, fonts, site name, meta, favicon.
2. Completely rewrite navigation (navigation.js) and create the new site map.
3. Redesign homepage as a streaming-style hub with hero + horizontal content rows.
4. Create core pages: /watch, /series/building-america, /play, /learn, /parents, /about.
5. Implement COPPA compliance checklist (see full section below) — add privacy policy, age gates, no kid tracking, Made for Kids notes, parental consent patterns.
6. Style all cards/thumbnails consistently with the brand lower-third style.
7. Add placeholder content for “Building America” series, STEM, Kindness, Songs, Games.
8. Keep everything fast, accessible, mobile-first, and SEO-friendly (Astrowind strengths).
9. Output clean, well-commented Astro/Tailwind code. Prefer components in src/components/widgets/ and ui/.

Always:
- Follow the brand tone: fun, uplifting, inclusive.
- Never collect personal data from children under 13 without verifiable parental consent.
- Use the exact COPPA checklist items as implementation requirements.
- After major changes, summarize what you did and list remaining tasks.

Start by analyzing the current repo structure and proposing the new file/folder plan + color palette + navigation.js changes.
```

---

## 2. Recommended New Site Structure (Astro pages)

```
src/pages/
├── index.astro                    # Homepage (hero + content carousels)
├── watch/
│   └── index.astro                # Full video library / filterable
├── series/
│   ├── index.astro                # All series
│   └── building-america.astro     # Flagship series hub + episodes
├── play/
│   └── index.astro                # Games & interactive
├── learn/
│   └── index.astro                # STEM / Frontier Tech / Educational
├── parents/
│   ├── index.astro                # Parent hub
│   └── resources.astro            # Printables, guides, COPPA info
├── about.astro
├── privacy.astro                  # COPPA-compliant privacy policy
├── contact.astro
└── blog/                          # Keep Astrowind blog for parent content
```

**Components to create or heavily customize:**
- `Header.astro` (bright sticky nav)
- `Hero.astro` (series spotlight)
- `ContentCarousel.astro` (Netflix-style horizontal rows)
- `VideoCard.astro` / `SeriesCard.astro` (with lower-third branding)
- `AgeFilterChips.astro`
- `ParentGate.astro` (for any data collection)
- `Footer.astro` (with COPPA notice)

---

## 3. Brand Tokens (update Tailwind / CustomStyles)

**Primary Colors (suggested):**
- Brand Blue: `#1E40AF` / `#3B82F6`
- Sunshine Yellow / Gold: `#FBBF24` / `#F59E0B`
- Kindness Purple: `#7C3AED`
- Growth Green: `#10B981`
- Accent Coral / Fun Orange: `#F97316`
- Dark for overlays: `#0F172A` / `#000000cc`
- Text: White + soft dark slate

**Fonts (Google Fonts or local):**
- Display / Headlines: `"Baloo 2", system-ui, sans-serif` (weights 700–800)
- Body / UI: `"Nunito", system-ui, sans-serif` (weights 400–700)

**Logo usage:**
- Prefer the flat white version with outlined “4” on dark/colored backgrounds.
- Always keep it high-contrast and never crop the “4” outline.

---

## 4. Homepage Wireframe (Implement This)

1. Sticky colorful Header with logo + main nav
2. Full-width Hero (featured series “Building America” + Play CTA)
3. Quick age / pillar filter chips
4. Horizontal carousels:
   - Featured / New This Week
   - Building America
   - From Raw to Ready: How Stuff is Made
   - Lumi's Lab
   - Songs & Rhymes
   - Games to Play
   - For Parents
5. Short Values / Mission strip
6. Newsletter / All4Kids Club CTA (parent-gated)
7. Footer with COPPA notice + socials + legal

Use the 4 thumbnail styles we already created as reference for card design (Classic Dark Bar recommended as default).

---

## 5. COPPA Compliance Checklist
**(Mandatory — implement every item)**

### A. Designation & Disclosure
- [ ] Mark all video content “Made for Kids” where published on YouTube / platform
- [ ] Clear site-wide notice: “This website is designed for children under 13 and their parents.”
- [ ] Link to full Privacy Policy in footer and any data forms
- [ ] Age-appropriate language everywhere

### B. Data Collection (Zero Tolerance for Kids)
- [ ] **Do not collect** any personal information (name, email, location, photos, device ID, etc.) from children under 13 without **verifiable parental consent** first
- [ ] No persistent identifiers or behavioral tracking cookies aimed at kids
- [ ] No third-party ad networks or analytics that create profiles of children (use only contextual / non-personalized where possible)
- [ ] If any parent email signup exists → require parent verification + clear purpose
- [ ] No social login buttons that could expose kids’ data

### C. Parental Controls & Gates
- [ ] Parent Gate component for any form that could collect data (math problem, “ask a grown-up”, or email confirmation)
- [ ] Clear “Parents” section with resources and how to contact us
- [ ] Easy way for parents to request deletion of any data
- [ ] No direct messaging or open chat between kids

### D. Advertising & Monetization
- [ ] Contextual ads only (or no ads on kid-facing pages initially)
- [ ] No personalized / interest-based advertising to children
- [ ] Affiliate / merch links must go through parent-facing pages when possible
- [ ] Clearly label any sponsored content

### E. Technical & Legal
- [ ] Privacy Policy written specifically for COPPA (include: what we collect, how used, parental rights, contact for deletion)
- [ ] Terms of Service that reference COPPA
- [ ] Secure HTTPS everywhere
- [ ] No third-party scripts that violate COPPA (audit Google Analytics, Facebook Pixel, etc. — prefer privacy-focused alternatives or none for kids)
- [ ] Cookie consent banner that is COPPA-aware (or minimal cookies)
- [ ] Annual review process noted in Privacy Policy
- [ ] Contact email for privacy/COPPA inquiries (e.g. privacy@all4kids.com)

### F. Content Safety
- [ ] All content age-appropriate and positive
- [ ] No external links that leave kids on unmoderated sites without parent gate
- [ ] Thumbnail and title safety (no clickbait)

**Implementation Priority:** Privacy Policy page + Parent Gate component + remove any tracking first.

---

## 6. Step-by-Step Conversion Order for Cursor

1. **Branding foundation**
   - Replace logo, update `config.yaml` / site title / description
   - Add Baloo 2 + Nunito fonts
   - Set new color palette in Tailwind / CustomStyles.astro

2. **Navigation**
   - Rewrite `src/navigation.js` (or equivalent)
   - Update Header component

3. **Homepage redesign**
   - Replace current magazine layout with the wireframe above
   - Create ContentCarousel + VideoCard components

4. **Core pages**
   - Build series/building-america.astro first (use our Lincoln thumbnail)
   - Then parents/, watch/, play/, learn/

5. **COPPA layer**
   - Create privacy.astro
   - Add ParentGate.astro
   - Audit and strip non-compliant tracking
   - Add footer COPPA notice

6. **Polish**
   - Consistent thumbnail lower-third style
   - Mobile optimization
   - Accessibility (contrast, keyboard, alt text)
   - SEO meta + Open Graph for series

7. **Content seeding**
   - Placeholder episodes for Building America
   - Sample Kindness / STEM / Songs cards
   - Parent resources stubs

---

## 7. Useful Commands & Notes for Cursor / Grok

- Always prefer Astro components over heavy JS.
- Use Tailwind utility classes heavily.
- Keep images optimized (Astro Image component).
- After every major change, run a mental “COPPA check”.
- When creating new cards, default to the “Classic Dark Bar” thumbnail style we approved.
- Reference existing assets in `/public` or `/src/assets` (logo, Building America thumbnail, etc.).

---

## 8. Next Actions After This README

1. Drop this README into the root of your Artevolves repo (or a new `docs/ALL4KiDS_CONVERSION.md`).
2. Open Cursor and paste the **Cursor Master Prompt**.
3. Tell Cursor: “Follow the ALL4KiDS_Cursor_Conversion_Guide_README.md step by step. Start with branding and navigation.”
4. Iterate with Grok for copy, new thumbnails, series bibles, or complex components.

---

**All4Kids — Building brighter kids for the future of America, one joyful adventure at a time!** 🚀✨

Created for Daniel / Tinajero Studios  
July 2026  
Ready for Cursor + Grok collaboration.
