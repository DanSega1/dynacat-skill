# Dynacat Dashboard Skills

Agent-agnostic skills for designing, planning, and implementing Glance or Dynacat homelab dashboards.

The package is designed for the standard Skills CLI:

```bash
npx skills add DanSega1/dynacat-skill
```

## What This Provides

Primary skill:

- `$dynacat-dashboard-architect`: install this first. It routes requests through discovery, planning, approval, implementation, and final review.

Specialized skills:

- `$dynacat-dashboard-discovery`: use for from-scratch dashboards, existing dashboard reviews, platform selection, service discovery, and requirements gathering.
- `$dynacat-dashboard-planning`: use for approval-ready architecture plans, service matrices, diagrams, folder structures, and implementation gates.
- `$dynacat-dashboard-implementation`: use only after architecture approval, or for narrow patches to an existing dashboard implementation.

Shared reference:

- `references/source-of-truth.md`: central source list for Glance, community widgets, and Dynacat references.

## Installation

### Recommended: npx skills

Install the primary router skill:

```bash
npx skills add DanSega1/dynacat-skill --skill dynacat-dashboard-architect
```

Install all skills from the repo:

```bash
npx skills add DanSega1/dynacat-skill --all
```

List available skills:

```bash
npx skills add DanSega1/dynacat-skill --list
```

Install to specific agents when supported by your Skills CLI version:

```bash
npx skills add DanSega1/dynacat-skill --all --agent cursor claude-code codex
```

The Skills CLI installs skills into the agent-compatible skills location for the current project or selected agents.

### Manual Install

Copy or reference these paths in your agent/tool:

```text
AGENTS.md
skills/
references/source-of-truth.md
custom-agents/dynacat-dashboard-architect.md
```

For tools without a formal skill system, paste the router prompt into the tool's custom instructions and keep the `skills/` folder available as reference material.

## Usage Examples

### Create a Dashboard From Scratch

```text
Use $dynacat-dashboard-architect. I want a new dashboard for Docker, Uptime Kuma, Grafana, Authentik, Plex, and Ollama. I am undecided between Glance and Dynacat.
```

Expected flow:

1. `$dynacat-dashboard-architect`
2. `$dynacat-dashboard-discovery`
3. `$dynacat-dashboard-planning`
4. user approval
5. `$dynacat-dashboard-implementation`
6. final optimization review

### Review an Existing Glance Dashboard

```text
Use $dynacat-dashboard-architect to review my existing Glance config and recommend whether to keep Glance or migrate to Dynacat. It feels cluttered and slow on mobile.
```

Expected flow:

1. analyze existing config and pain points
2. compare Glance vs Dynacat
3. produce an approval-ready plan
4. stop before implementation

### Implement an Approved Plan

```text
I approve the architecture plan. Use $dynacat-dashboard-implementation to implement it and run validation.
```

Expected flow:

1. config generation
2. YAML/Docker/UI validation where available
3. final review with tested/not-tested notes

## Agent and Orchestrator Support

This repo is agent-agnostic. The shared source of behavior is `AGENTS.md`, the router skill, and the specialized skills. Tool-specific files are thin adapters.

| Tool | Support File | Support Type | Notes |
| --- | --- | --- | --- |
| Codex | `AGENTS.md`, `skills/*/SKILL.md` | Native repo instructions plus skills | Manual invocation uses `$skill-name`. |
| Claude Code | `CLAUDE.md`, `skills/*/SKILL.md` | Adapter plus skills | Manual invocation commonly uses `/skill-name`. |
| Cursor | `.cursor/rules/dynacat-dashboard.mdc`, `skills/*/SKILL.md` | Adapter plus skills | Rule points Cursor to shared instructions and skill files. |
| Windsurf | `.windsurf/rules/dynacat-dashboard.md`, `.windsurfrules`, `skills/*/SKILL.md` | Adapter plus skills | Workspace rules point to the shared repo instructions. |
| GitHub Copilot | `.github/copilot-instructions.md`, `skills/*/SKILL.md` | Adapter plus skills | Points Copilot to the shared workflow and approval gate. |
| OpenCode | `AGENTS.md`, `OPENCODE.md`, `skills/*/SKILL.md` | Adapter plus skills | Uses `AGENTS.md` as the primary instruction source. |
| Other agents | `skills/*/SKILL.md`, `custom-agents/dynacat-dashboard-architect.md` | Manual | Paste or import the router prompt and expose the `skills/` folder as reference context. |

Orchestrator support:

| Orchestrator | Status | Behavior |
| --- | --- | --- |
| Squad / `.squad` | Supported | If `.squad` exists in the consuming repository, inspect `.squad/agents`, `.squad/tasks`, `.squad/memory`, and `.squad/decisions` before work. Persist decisions, discoveries, and task state there. |
| Router skill | Supported | `$dynacat-dashboard-architect` chooses discovery, planning, or implementation. |
| Custom agent router | Supported | `custom-agents/dynacat-dashboard-architect.md` can be imported into tools with custom-agent UIs. |
| Manual human approval | Required for broad builds | Planning must stop for review before implementation. |
| Multi-agent decomposition | Recommended for complex work | Split architect, backend, frontend, devops, QA, reviewer, and security reviewer responsibilities when useful. |

## Repository Layout

```text
.
├── AGENTS.md
├── CLAUDE.md
├── OPENCODE.md
├── .cursor/rules/dynacat-dashboard.mdc
├── .github/copilot-instructions.md
├── .windsurf/rules/dynacat-dashboard.md
├── .windsurfrules
├── custom-agents/
│   └── dynacat-dashboard-architect.md
├── references/
│   └── source-of-truth.md
├── skills/
│   ├── dynacat-dashboard-architect/
│   ├── dynacat-dashboard-discovery/
│   ├── dynacat-dashboard-planning/
│   └── dynacat-dashboard-implementation/
└── tests/
```

## Testing

```bash
npm test
```

Package dry run:

```bash
npm pack --dry-run
```

If your local npm cache has ownership problems, use a temporary cache:

```bash
env npm_config_cache=/private/tmp/dynacat-npm-cache npm pack --dry-run
```

## Design Notes

- Prefer `npx skills add DanSega1/dynacat-skill --skill dynacat-dashboard-architect` for installation.
- Keep source-of-truth references in `references/source-of-truth.md`; do not duplicate that file inside every skill.
- Keep tool-specific instruction files thin so the repo remains DRY.
- Use skills for reusable workflows.
- Use the custom-agent router when a tool supports dedicated personas or custom agents.
- Use `AGENTS.md` as the default fallback for tools that understand repo-level agent instructions.
