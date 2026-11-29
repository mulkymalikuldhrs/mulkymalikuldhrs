<div align="center">

# Mulky Malikul Dhaher

**Web systems · AI agents · quantitative decisions**

North Aceh, Indonesia

[![Codeberg](https://img.shields.io/badge/Codeberg-mulkymalikuldhr-2185D0?style=flat-square&logo=codeberg&logoColor=white)](https://codeberg.org/mulkymalikuldhr)
[![GitHub](https://img.shields.io/badge/GitHub-mulkymalikuldhrs-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/mulkymalikuldhrs)
[![GitLab](https://img.shields.io/badge/GitLab-mulkymalikuldhr-FC6D26?style=flat-square&logo=gitlab&logoColor=white)](https://gitlab.com/mulkymalikuldhr)
[![Email](https://img.shields.io/badge/email-mulkymalikudhr@mail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:mulkymalikudhr@mail.com)

</div>

---

## What I do

I build small systems I can rerun and check. Most of it is web platforms, agent tooling, and market research that stays on paper.

Rust goes into anything that has to be small and fast — a decision engine under 40M parameters, on a CPU, with no network. TypeScript and Next.js for the web layer. Python for training and evaluation. Kotlin and Dart when it has to run on a phone.

## How I work

- **Repeatable over impressive.** A result I cannot reproduce is not a result.
- **Numbers or nothing.** A performance claim carries the file where it was measured.
- **Honest labels.** *Released*, *in development* and *research* are three different things. I do not blur them.
- **Paper only.** Trading projects simulate. Nothing moves real money on its own.
- **No secrets in repositories.** Keys live in the host's secret store, never in commits, logs or chats.

## Building now

**jeumpa** — a decision engine: ≤ 40M parameters, CPU only, offline, no server, no account, and allowed to answer "I don't know". Targets are under 500 ms on an 8 GB CPU, ECE under 0.15, peak RAM under 1.5 GB. Rust core; Python only in `train/`; ONNX between them. Phase 0 passed its gate on a measured XOR baseline. The repository is private while the foundation is being laid.

## Selected work

| Project | What it is | Stage |
|---|---|---|
| [kuta-ecosystem](https://github.com/mulkymalikuldhrs/kuta-ecosystem) | 11-microservice commerce platform where agents run the storefront, the supplier pipeline and personalisation. FastAPI + Next.js/Medusa. | Released, v20.0.1 |
| [RepoPilot](https://github.com/mulkymalikuldhrs/RepoPilot) | Git repository synchronisation and automated repair platform. | In development |
| [MitaStock](https://github.com/mulkymalikuldhrs/MitaStock) | Stock assistant for small grocery shops, Android. | In development |
| [Quant-Nanggroe-AI](https://github.com/mulkymalikuldhrs/Quant-Nanggroe-AI) | Quantitative analysis of Nanggroe market data. Simulated only. | Research |
| [KALEN](https://github.com/mulkymalikuldhrs/KALEN) · [mnemosyne](https://github.com/mulkymalikuldhrs/mnemosyne) | Scheduling and knowledge-management experiments, kept as reference. | Archived |

Older work — `pase-fx`, `BioWallet`, `GlowPilot`, `oke-mekanik-mobile-service`, `SolSniperX`, `AI-MultiColony-Ecosystem` — is archived. It stays public so the record is complete, not because it is maintained.

## Stack

| Layer | Tools |
|---|---|
| Languages | Rust · TypeScript · Python · Kotlin · Dart |
| Web | Next.js · React · FastAPI · Express · Tailwind |
| Data | PostgreSQL · Redis · Supabase |
| Ops | Docker · Nginx · GitHub Actions · Vercel · Cloudflare Workers |

## Working in the open

Most repositories live on Codeberg; GitHub and GitLab carry mirrors. Issues and pull requests are welcome on any of them, but Codeberg is where changes land first.

If you want to help: pick a repository, open an issue saying what you intend to change, and keep the change small enough to review in one sitting.

## Elsewhere

- Codeberg — [codeberg.org/mulkymalikuldhr](https://codeberg.org/mulkymalikuldhr)
- GitHub — [github.com/mulkymalikuldhrs](https://github.com/mulkymalikuldhrs)
- GitLab — [gitlab.com/mulkymalikuldhr](https://gitlab.com/mulkymalikuldhr)

---

<sub>Checked by hand on 2026-11-29. Stage labels follow the state files of each project.</sub>
