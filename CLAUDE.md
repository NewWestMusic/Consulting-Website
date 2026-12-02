# Studio Ascent — Consulting Website

## What this is
Marketing site for **Studio Ascent**, Christian Bideau's consulting practice for music teachers and music school owners. Christian founded New West Music (New Westminster, BC) and grew it to 700+ students; the site sells that experience as consulting.

- Repo: https://github.com/NewWestMusic/Consulting-Website
- Hosting: Vercel (deploys automatically on push to the main branch). Live at https://www.studioascentconsulting.com/ (the bare domain redirects to www). The old https://consulting-website-rho.vercel.app/ address still serves the site; the canonical tag points search engines at the domain.
- Stack: one static `index.html` with inline CSS and JS. No build step, no framework. Keep it that way unless asked.

## Audience
Music teachers and music school owners at four stages:
1. Going independent as a teacher
2. Hiring a first team of teachers
3. Growing a school past 200–300 students
4. Refining a 500+ student operation

## Offer
- Free 15-min discovery call (primary conversion goal), booked through the Cal.com inline embed (`christian-bideau-821zvl/15min`) in the #contact section. Don't break this embed.
- Tier 1 "The Hot Seat": 60-min session, hourly
- Tier 2 "Monthly Ascent": 2 calls/month plus email support (featured, "Most popular")
- Tier 3 "The Full Ascent": priced per project

## Brand
- Colors (CSS vars in `:root`): yellow `#FCBE1A`, grey-blue `#405678`, ink `#1A1F2E`, light grey `#EEF1F5`
- Font: Hurme Geometric Sans 3, the New West Music brand font, self-hosted from `/fonts` (Latin-subset woff2: 300, 400, 400 italic, 600, 700, 900; weight 500 maps to the 600 file). Both `--display` and `--sans` use it. Commercial font: keep a valid web licence, and don't add other weights without converting them the same way.
- Voice: first person ("I"), direct, practical, experience over theory. Canadian spelling ("enrolment").

## Working rules
- Make focused changes and commit with clear messages. Push only when asked or when a task is finished.
- Keep commented-out blocks (old contact form, hero stage card) unless told to delete them.
- Never name New West Music on the site (copy, alt text, meta tags, structured data). Refer to it as "a 700-student music school I built" or "my own school". The background above is for context only.
- Don't invent statistics, testimonials, credentials or client names. If copy needs a fact you don't have, leave a clear `TODO:` and ask.
- Check every change at desktop and mobile widths (breakpoints at 1080px, 900px and 560px).

## Current goal: organic search (SEO)
Known issues to fix:
- No meta description, canonical tag, Open Graph or Twitter tags, or favicon
- `<title>` says "Studio Consulting" (brand is Studio Ascent) and has no searchable phrase like "music school consulting"
- No structured data. Add JSON-LD for Person (Christian Bideau), ProfessionalService, and the services offered
- No `robots.txt` or `sitemap.xml`
- Only one page on a vercel.app subdomain. Plan: own domain, then dedicated pages per service and per growth stage, plus a blog/resources section
- Testimonials (Sarah R., Marcus K., Jamie L.) are placeholders and are commented out, along with the Results nav link. Restore both only with real client quotes. The "consulted with music schools across multiple countries" credential is also commented out until Christian confirms it.
- Hero `<h2>` in yellow on white has low contrast; check accessibility
- Both portrait images use `loading="lazy"`; the hero image is above the fold and should load eagerly

## Open decisions
- Which keywords to target first (SEO audit in progress)
