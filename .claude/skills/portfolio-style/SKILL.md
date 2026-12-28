---
name: portfolio-style
description: Shahu's rules for this portfolio site. Read before writing or changing any code, text or design in this repo, including blog posts, project pages, button labels and error messages.
---

# Portfolio style

This is Shahu's own site, his backyard, not an interview. It was hand coded and should keep feeling that way.

## Code
- Simple code a person would write. No clever tricks, no abstractions for things used once.
- Follow what the repo already does: Next.js app router, Tailwind classes in the JSX, small components, data in plain arrays.
- Few comments. When one helps, keep it short, like `// create api connection`. Never explain what the code already says.
- Keep each piece of data in one place. Projects live in `lib/projects.ts`.
- Don't add a package for something small.

## Text
- Informal, short, simple words. Write like a senior dev explaining something to a friend: minimal, but it lands.
- Say what the thing does and what was annoying or fun about it.
- A bit playful, not too much. No jokey one-liners or commentary under things, Shahu finds them cringe.
- No LinkedIn English: spearheaded, leveraged, passionate, production-grade, scalable, robust, seamless, cutting-edge, hands-on experience.
- No overselling, even when it is true. Say it once, plainly.
- No tagline lines that try to sound meaningful, like "software that helps get musicians paid". Say the plain fact.
- No em dashes, no "not just X but Y", no neat groups of three.
- Contractions are good.
- Work experience is clear and professional, not chatty: start with what was done (Built, Fixed, Investigate), name the actual tech, simple words. No jokes, no bragging, no vague lines. Keep it short.
- Don't name clients or describe bugs that make an employer's product look bad.
- Larp mode (`components/larp.tsx`) is the one place for LinkedIn slop, on purpose. Home page only, always off by default. Play it dead serious: it should never sound like it knows it's a joke. Mostly agents and AI workflows, with Rust in the intro. Jokes are about tech and LinkedIn culture, never an employer or client, and never a claim someone could believe.
- Never make up facts, numbers, feelings or stories for Shahu. If something is missing, put `[placeholder: what is needed]` and list it when handing over.

| Instead of | Write |
| --- | --- |
| Diagnosed and resolved client-reported bugs across multiple interconnected systems | Fixed bugs clients reported. Usually meant digging through TypeScript, C# and two databases to find the cause. |
| A production-ready SaaS platform for a modern, engaging learning experience | Upload a PDF, get the summary as reels you can swipe through. |

## Design
- Keep the bones: narrow column, dashed lines that run past the edges, grey palette, Inter, light and dark.
- Small interesting details are welcome if they say something about Shahu. No gradients, glows, glass cards or animation for the sake of it.
- The handwritten font is only for the keyboard line in the footer. Shahu doesn't like it anywhere else.
- Dashed lines between sections are strings that pluck when the mouse crosses them (`components/string-line.tsx`). No cursor followers or mouse gradients.
- Work experience comes first and is never hidden behind a click. Projects come second.
- Work experience is one or two short paragraphs per job, an overall picture in Shahu's own words. No bullets (looks like a resume) and no label/description tables (AI slop). The detailed points belong in the resume.
- Compact: `max-w-3xl` page, body text 14-15px, tight section spacing. Shahu doesn't like big fonts, wide pages or lots of empty space.
- When unsure, show less.
- Check mobile and desktop, in light and dark, before calling it done.
