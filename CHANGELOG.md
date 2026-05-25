# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [5.0.0] - 2026-05-25

### Fixed — Zero Broken Services
- **REMOVED** `github-readme-stats.vercel.app` entirely (permanently 503 DEPLOYMENT_PAUSED)
- All stats now use `shields.io` dynamic JSON badges (100% uptime, no Vercel dependency)
- Streak stats use `demolab.com` mirror (reliable)

### Fixed — No Overclaim
- About Me: "architect production-ready AI systems" → "I learn and build open source projects"
- Bio: humble trilingual description (no exaggeration)
- Projects: simple tech stack table (no buzzwords)
- Removed `const mulky` funfact/philosophy overclaims

### Added — Maximum Animation
- **Venom header** — `type=venom` animated SVG with emerald gradient
- **5 animated section headers** — `type=slice` with fadeIn animation (ABOUT, TECH STACK, STATS, PROJECTS, TROPHIES, CONNECT)
- **3 animated egg badges** — ID/EN/CN language indicators with fadeIn
- **Animated blinking divider** — gradient cyan blink line
- **Dev quote** — random rotating GitHub quotes
- **Streak stats** — full-width 920px with custom emerald colors
- **Activity graph** — 940px wide with area fill
- **Snake** — dark/light mode auto-switch

### Design
- Color palette: `0d0221` / `150734` / `0d7a5f` / `00ffd1` (dark emerald venom)
- All badges `labelColor=0d0221` (matches theme)
- Clean table-based project list (no emoji, no descriptions)
- Minimal, no fluff, no overclaim

## [4.0.0] - 2026-05-25
- Fixed broken Heroku services, added shields.io fallback

## [3.0.0] - 2026-05-25
- Added trophies, snake dark/light, templates

## [2.0.0] - 2026-05-25
- Redesign with animated header

## [1.0.0] - 2025-05-25
- Initial profile

---

> Maintained by **Mulky Malikul Dhaher** | [mulkymalikuldhaher@email.com](mailto:mulkymalikuldhaher@email.com)
