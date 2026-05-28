# OpenCode Instructions

Use `AGENTS.md` as the primary agent instruction file.

For Glance or Dynacat dashboard work, route requests through `custom-agents/dynacat-dashboard-architect.md` and load the relevant skill from `skills/`.

If a `.squad` directory exists in the consuming repository, inspect `.squad/agents`, `.squad/tasks`, `.squad/memory`, and `.squad/decisions` before implementation.
