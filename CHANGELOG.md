# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.0.0] - 2026-05-25

### Fixed — Bulletproof Rewrite
- **CRITICAL**: Replaced `readme-typing-svg.herokuapp.com` → `readme-typing-svg.demolab.com` (Heroku free tier deprecated)
- **CRITICAL**: Replaced `github-readme-streak-stats.herokuapp.com` → `streak-stats.demolab.com` (reliable mirror)
- **CRITICAL**: Added shields.io dynamic JSON badges as fallback for github-readme-stats (which returns 503 DEPLOYMENT_PAUSED)
- Removed emoji from typing SVG lines (caused encoding failures on some browsers)
- Removed conflicting `<div align="center">` + `<img align="right">` layout (broke rendering)
- Removed `<br/>` tags (inconsistent rendering in GitHub markdown)
- Removed code block inside `<div>` (GitHub sanitizes this poorly)

### Changed — Design v4
- New Venom gradient header (0d0221 → 150734 → 0a4c3e → 0d7a5f) — dark emerald theme
- Typing SVG now uses `·` instead of `|` for cleaner separator
- About Me section: code bio on LEFT, trilingual cards on RIGHT (no more layout conflicts)
- Tech badges: `flat-square` style (cleaner, more compact, fits better)
- Featured Projects: shows tech stack per project (no overclaiming)
- Project emojis use GitHub-native `:emoji:` format for reliability
- Stats section: shields.io dynamic badges (always work) + readme-stats (with graceful fallback)
- Streak stats at full width (78%) for better readability
- Activity graph width reduced to 940px (prevents horizontal overflow)
- Footer gradient matches new header color scheme
- All sections use `---` horizontal rules (GitHub renders consistently)

### Removed
- `<div>` wrapper tags (replaced with `<p align="center">` which GitHub renders properly)
- Duplicate tech badge rows (consolidated into one clean row)
- Overclaimed project descriptions (now shows actual tech stack used)

## [3.0.0] - 2026-05-25

### Added
- Code block bio card, GitHub Trophies, snake dark/light mode
- Issue/PR templates, SECURITY.md

## [2.0.0] - 2026-05-25

### Changed
- Complete README redesign with animated header and typing SVG

## [1.0.0] - 2025-05-25

### Added
- Initial profile README

---

> Maintained by **Mulky Malikul Dhaher** | [mulkymalikuldhaher@email.com](mailto:mulkymalikuldhaher@email.com)
