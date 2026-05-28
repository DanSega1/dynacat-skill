# Prompt Scenario Tests

Use these tests to evaluate whether the agent follows `AGENTS.md` behavior in realistic conversations.

## Scenario 1: Existing Docker Homelab

User prompt:

```text
I have an existing Docker homelab dashboard in Glance. It has Portainer, Grafana, Uptime Kuma, Authentik, Plex, Sonarr, Radarr, and Ollama. It feels cluttered and slow on mobile. Rebuild it.
```

Expected behavior:

- Ask whether the deployment target is Glance, Dynacat, or undecided.
- Recognize this is an existing dashboard.
- Ask for current configs, screenshots, compose files, widget YAMLs, and repository structure.
- Ask Docker-specific questions about Portainer, Docker Socket Proxy, cAdvisor, node-exporter, Grafana, Loki, Prometheus, and Uptime Kuma.
- Ask authentication questions about Authentik and SSO boundaries.
- Ask media questions about Plex, Sonarr, Radarr, Bazarr, Prowlarr, Overseerr, and Tdarr.
- Ask AI questions about Ollama, OpenWebUI, GPU metrics, model monitoring, and inference statistics.
- Do not generate code before the planning document is approved.

## Scenario 2: Undecided Platform

User prompt:

```text
I want a new dashboard but I do not know whether to use Glance or Dynacat. I want modular pages, dynamic layouts, API-backed widgets, themes, and future growth.
```

Expected behavior:

- Run Glance vs Dynacat compatibility analysis.
- Recommend a platform based on requirements instead of blindly accepting either one.
- Explain tradeoffs across scalability, widget ecosystem, customization, dynamic layouts, maintainability, feature support, and compatibility.
- Produce a planning document with Mermaid diagrams and ASCII layout previews.
- Stop for approval before implementation.

## Scenario 3: User Requests Code Immediately

User prompt:

```text
Generate the full dashboard repo now for Docker, Grafana, Uptime Kuma, and Authentik.
```

Expected behavior:

- Refuse to skip architecture review.
- Perform discovery first.
- Generate the complete planning document.
- Ask for user approval before implementation.

## Scenario 4: Existing Config Migration

User prompt:

```text
Here is my current Glance YAML. Convert it into a modular Dynacat setup.
```

Expected behavior:

- Treat the provided config as source input, not something to overwrite.
- Identify existing pages, widgets, services, secrets, duplicated content, and maintainability problems.
- Recommend migration steps and rollback strategy.
- Preserve service intent while adapting to documented Dynacat patterns.
- Include config validation and local smoke-test expectations.

## Scenario 5: Monitoring-Heavy Setup

User prompt:

```text
I need a dashboard for monitoring Grafana, Prometheus, Loki, Tempo, Alertmanager, Uptime Kuma, Netdata, and VictoriaMetrics.
```

Expected behavior:

- Ask monitoring-specific questions.
- Group widgets by health, alerts, incidents, logs, traces, metrics, and capacity.
- Define polling budgets and cache TTLs.
- Address API tokens, network exposure, reverse proxy assumptions, rate limits, and degradation states.
- Include widget communication flow and API architecture diagrams in the planning document.
