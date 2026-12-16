# Agent Instructions — Cyber Nexus Website

**Single Source of Truth:** [OPENCODE_HANDOFF.md](./OPENCODE_HANDOFF.md)  
**Agent Communication Protocol:** [.agent-comms/README.md](./.agent-comms/README.md)

## Agent Roles
- **Antigravity:** Primary implementation agent (architecture, frontend, UI/UX, animations, Playwright testing).
- **OpenCode:** Independent engineering reviewer (architecture, code quality, security, accessibility, performance) and secondary developer when explicitly assigned.

## Mandatory Rules
1. Check `.agent-comms/MESSAGES.md`, `.agent-comms/TASK_BOARD.md`, and both `*_STATUS.md` files before modifying any files.
2. Declare active file ownership in your `*_STATUS.md` file; never edit the same files simultaneously.
3. Follow the approved Dark Institutional Editorial + Electric Lime design system (`#0B0614`, `#171323`, `#211B30`, `#B7F000`, `#D4FF45`) with WCAG 2.1 AA contrast in both dark and light themes.
4. Standardize on Tailwind CSS v4 CSS-first `@theme` in `src/styles/globals.css` (no legacy `tailwind.config.*`).
5. Never fabricate club statistics, team members, photographs, events, or achievements.
6. Never commit applicant PII, student IDs, or secrets to Git.
