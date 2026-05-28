# Dynacat Dashboard Skills

Agent-agnostic skills and router prompts for designing, planning, and implementing Glance or Dynacat homelab dashboards.

The package is intentionally split into:

- shared repository instructions
- composable skills
- a custom-agent router prompt
- thin adapter files for common AI coding agents
- one shared source-of-truth reference file

## What This Provides

Skills:

- `$dynacat-dashboard-discovery`: use for from-scratch dashboards, existing dashboard reviews, platform selection, service discovery, and requirements gathering.
- `$dynacat-dashboard-planning`: use for approval-ready architecture plans, service matrices, diagrams, folder structures, and implementation gates.
- `$dynacat-dashboard-implementation`: use only after architecture approval, or for narrow patches to an existing dashboard implementation.

Router prompt:

- `custom-agents/dynacat-dashboard-architect.md`: chooses the right skill based on user intent.

Shared reference:

- `references/source-of-truth.md`: central source list for Glance, community widgets, and Dynacat references.

## Installation

### npx

After publishing to npm:

```bash
npx dynacat-dashboard-skills install
```

The installer copies skills into:

```text
${CODEX_HOME:-~/.codex}/skills
```

It copies shared references into:

```text
${CODEX_HOME:-~/.codex}/dynacat-dashboard/references
```

It also stages the custom-agent router prompt at:

```text
${CODEX_HOME:-~/.codex}/custom-agents/dynacat-dashboard-architect.md
```

### Local Development

```bash
git clone https://github.com/DanSega1/dynacat-skill.git
cd dynacat-skill
node bin/dynacat-dashboard-skills.js install
```

### Manual Install

Copy or reference these paths in your agent/tool:

```text
AGENTS.md
custom-agents/dynacat-dashboard-architect.md
skills/
references/source-of-truth.md
```

For tools without a formal skill system, paste the router prompt into the tool's custom instructions and keep the `skills/` folder available as reference material.

## Usage Examples

### Create a Dashboard From Scratch

```text
Use the Dynacat dashboard architect. I want a new dashboard for Docker, Uptime Kuma, Grafana, Authentik, Plex, and Ollama. I am undecided between Glance and Dynacat.
```

Expected flow:

1. `$dynacat-dashboard-discovery`
2. `$dynacat-dashboard-planning`
3. user approval
4. `$dynacat-dashboard-implementation`
5. final optimization review

### Review an Existing Glance Dashboard

```text
Review my existing Glance config and recommend whether to keep Glance or migrate to Dynacat. It feels cluttered and slow on mobile.
```

Expected flow:

1. analyze existing config and pain points
2. compare Glance vs Dynacat
3. produce an approval-ready plan
4. stop before implementation

### Implement an Approved Plan

```text
I approve the architecture plan. Implement it and run validation.
```

Expected flow:

1. `$dynacat-dashboard-implementation`
2. config generation
3. YAML/Docker/UI validation where available
4. final review with tested/not-tested notes

## Agent and Orchestrator Support

This repo is agent-agnostic. The shared source of behavior is `AGENTS.md`, the router prompt, and the skills. Tool-specific files are thin adapters.

| Tool | Support File | Support Type | Notes |
| --- | --- | --- | --- |
| Codex | `AGENTS.md`, `skills/*/SKILL.md`, `custom-agents/dynacat-dashboard-architect.md` | Native repo instructions plus skills | `npx dynacat-dashboard-skills install` stages skills under `${CODEX_HOME:-~/.codex}`. |
| Claude Code | `CLAUDE.md` | Adapter | Points Claude to shared instructions, router prompt, and skills. |
| Cursor | `.cursor/rules/dynacat-dashboard.mdc` | Adapter | Rule points Cursor to shared instructions and skill files. |
| Windsurf | `.windsurf/rules/dynacat-dashboard.md`, `.windsurfrules` | Adapter | Workspace rules point to the shared repo instructions. |
| GitHub Copilot | `.github/copilot-instructions.md` | Adapter | Points Copilot to the shared workflow and approval gate. |
| OpenCode | `AGENTS.md`, `OPENCODE.md` | Adapter | Uses `AGENTS.md` as the primary instruction source. |
| Other agents | `custom-agents/dynacat-dashboard-architect.md` | Manual | Paste or import the router prompt and expose the `skills/` folder as reference context. |

Orchestrator support:

| Orchestrator | Status | Behavior |
| --- | --- | --- |
| Squad / `.squad` | Supported | If `.squad` exists in the consuming repository, inspect `.squad/agents`, `.squad/tasks`, `.squad/memory`, and `.squad/decisions` before work. Persist decisions, discoveries, and task state there. |
| Custom agent router | Supported | Uses `custom-agents/dynacat-dashboard-architect.md` to choose discovery, planning, or implementation. |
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
│   ├── dynacat-dashboard-discovery/
│   ├── dynacat-dashboard-planning/
│   └── dynacat-dashboard-implementation/
├── bin/
│   └── dynacat-dashboard-skills.js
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

- Keep source-of-truth references in `references/source-of-truth.md`; do not duplicate that file inside every skill.
- Keep tool-specific instruction files thin so the repo remains DRY.
- Use skills for reusable workflows.
- Use the custom-agent router when a tool supports dedicated personas or custom agents.
- Use `AGENTS.md` as the default fallback for tools that understand repo-level agent instructions.
