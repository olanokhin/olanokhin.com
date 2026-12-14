# Home page v2: hypothesis

Applied to `src/pages/index.astro` on 2026-12-14.

## Problem

- Everything sits in a 780px column on a wide screen, so the page reads like a document.
- Section titles (20px) and card titles (17px) look the same, and sections have no edges.
- Three sections in a row have the same shape: title, paragraph, button.
- The hero has a 44px title, a 220px photo and no main call to action.
- The strongest proof (cases, TensorLupa) sits below the middle of the page.

## Hypothesis

A visitor who sees in the first screen who Alex is, what he proves, and one free low-risk next step
(a 15-minute call) will book that call more often than one who reads the current list of sections.

## Offer change

- Main entry: **free 15-minute call**. On the call we look at the problem and decide whether Alex can help
  and what to do first. Paid packages (/services) come after that call.
- The paid €95 Expert Session stays a package on /services, but is no longer the first step on the home page.
- The call is booked through the Google Calendar appointment schedule "Intro call with Alex Anokhin",
  switched from 30 to 15 minutes. /career no longer links to it.
- Still open: /services and `36-plan/SERVICES_AND_FUNNEL.md` still name the €95 session as the main entry.

## Layout (option C)

1. **Hero.** Large title (up to 68px), subtitle, amber button "Book a free 15-minute call",
   secondary "Career & CV", one line on what happens on the call. On the right: the portrait, nothing over it.
2. **Proof strip.** Four facts between hairlines: Wire and Exyte, Campus Founders, three hackathon wins, two language models.
3. **Section rows.** Each section is a row: title on the left (26px), content on the right, a line between rows.
   - Selected work, newest first in a 2×2 grid: facilities management client (NDA), TensorLupa, Exyte, Wire. A next-word example was tried on the hero
     portrait and then inside the TensorLupa card; both made the page heavier, so it was dropped.
   - How I can help: services in one line plus the method as three steps.
   - References: the two letters.
4. **Closing block.** One question, what the free call is, the amber button again.

## Rules kept

- Tokens from `global.css` only. Amber appears once per screen.
- Home container widens to 1120px; other pages keep 780px.
- Background grid on the home page is dimmed.
- Reduced motion: no hero fade.
- Mobile: the portrait becomes the small avatar, rows stack.

## What to measure after launch

- Clicks on "Book a free 15-minute call" per home page visit (hero and closing block separately).
- Booked calls per week, and how many lead to a paid package.
