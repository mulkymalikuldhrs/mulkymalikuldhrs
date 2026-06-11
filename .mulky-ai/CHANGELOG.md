# Mulky AI v8 Changelog

## v8.0.0 - 2026-06-12

### Added
- GitHub OAuth Device Flow for secure authentication
- PAT fallback with session-only token storage
- Auto-fork for non-owners with PR-based contributions
- Swarm Agent Architecture (Scanner, Healer, Writer, Merger, Architect, Sentinel)
- Full Repository Heal operation
- Deep scan across all user repos
- Auto-fix GitHub Issues with PR creation
- Branch scanning with health status visualization
- Auto-merge healthy branches with conflict detection
- Self-upgrade protocol
- Cross-repo architecture ingestion
- Persistent memory system (.mulky-ai/state.json)
- Changelog tracking and export
- Session save/load/resume
- Professional Jarvis-grade dark theme UI
- Swarm agent status indicators
- Real-time telemetry panel
- Branch health map with interactive healing
- Keyboard shortcuts (Ctrl+S, Ctrl+L)

### Fixed
- Broken GitHub Actions workflow (branches: ain] -> [main])
- Incorrect workflow paths (chatbot/** -> docs/chatbot/**)
- Artifact path in deploy workflow

### Security
- Tokens stored in session only, never in permanent localStorage
- No tokens committed to source code
- OAuth Device Flow eliminates need for client_secret
