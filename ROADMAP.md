# TicTacCourt — Roadmap & Status

> **Live Status:** v1.0.0 Alpha Active Development

## Phase 1: Core Engine & Deterministic Rules (Done)
- [x] Dynamic grid state engine supporting 3x3 and 4x4 boards.
- [x] Pure win, loss, and draw evaluators with linear alignment checks.
- [x] Board mutations: `SWAP`, `FREEZE`, `EXPAND_GRID`, `EXTRA_TURN`, and `BLOCK_CELL`.
- [x] Web Audio API procedural sound synthesizer (click, objection chime, gavel strike, fanfare).

## Phase 2: AI Arbiter & Courtroom Mechanics (Done)
- [x] Objection filing modal with plain-English quick-assist chips.
- [x] Offline Mock Arbiter with 15 humorous, contextual rulings for zero-latency free play.
- [x] BYOK Google Gemini provider integration (non-streaming; key sent via `x-goog-api-key` header).
- [x] Adversary AI Bot with heuristic play (win, block, center, corner) and automated counter-rebuttals.
- [ ] Minimax search bot (planned; not implemented — the current bot is heuristic).
- [ ] BYOK Groq provider (planned; not implemented).

## Phase 3: 2026 UI & Social Sharing (Done)
- [x] 2026 Modern Light Theme (zinc-50 canvas, white cards, amber/gold accents).
- [x] Animated Arbiter HUD with gavel strike physics and speech bubbles.
- [x] Shareable Match Verdict Card for 1-click social sharing (LinkedIn / X).
- [x] Full Vitest automated test suite for rules, mutations, and arbiter schemas.

## Phase 4: Multiplayer & Future Extensions (Next Up)
- [ ] WebRTC P2P multiplayer room support.
- [ ] Voice-only plea mode using Web Speech API speech-to-text.
- [ ] Community Arbiter Persona selector (The Harsh Judge, The Bribable Ref, The Zen Arbiter).
