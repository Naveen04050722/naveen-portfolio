# Nallabothula Naveen Babu — Cybersecurity Portfolio

A fast, dependency-free portfolio site (HTML + CSS + vanilla JS) for a SOC Analyst L1 / Cybersecurity Analyst profile.

## Profile
- **Name:** Nallabothula Naveen Babu
- **Role target:** Cybersecurity Analyst / SOC Analyst L1
- **Email:** nallabothulanaveenbabu@gmail.com
- **Phone:** +91 62813 22860
- **Location:** India

## Structure
```
index.html              Page markup (semantic sections, accessible nav)
style.css               Design tokens, components, responsive rules
script.js               Theme toggle, mobile nav, scroll-spy, reveal animations
assets/hacker-profile.jpg   Profile image (replace with your photo)
assets/Nallabothula_Naveen_Babu_Resume.pdf   Add your resume here
```

## Features
- **Dark & light themes** with a header toggle; choice is saved to `localStorage` and defaults to the OS preference.
- **Sticky header** with active-section highlighting (scroll-spy) and a top scroll-progress bar.
- **Fully responsive** — 3-column desktop grids collapse to 1 column on mobile.
- **Accessible** — keyboard focus rings, `aria-expanded` on the menu, `prefers-reduced-motion` support.
- **No build step, no dependencies** — Google Fonts are the only external asset.

## Run locally
Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Publish on GitHub Pages
1. Push the contents of this folder to a repository.
2. **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**.
3. Your site appears at `https://<username>.github.io/<repo>/`.

## Before you publish
1. Replace `assets/hacker-profile.jpg` with a real, professional headshot (keep the same filename, or update the `src` in `index.html`).
2. Add `Nallabothula_Naveen_Babu_Resume.pdf` to `assets/` so the **Download Resume** button works.
3. Add your GitHub / LinkedIn links to the Contact section.
4. Update `og:title` / `og:description` in `<head>` and add an `og:image` if you want rich link previews.

## Content disclaimer
All security work described here was performed in authorised lab environments, CTF platforms (Hack The Box, TryHackMe), or on self-owned infrastructure.
