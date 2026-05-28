from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
PROMPT = (ROOT / "AGENTS.md").read_text(encoding="utf-8")


def normalized(text: str) -> str:
    return re.sub(r"\s+", " ", text.lower())


class AgentsPromptTest(unittest.TestCase):
    def test_required_sections_exist(self):
        required_sections = [
            "Repository Agent Instructions",
            "Dynacat and Glance Architecture Prompt",
            "Enhanced Discovery and Architecture Rules",
            "Platform Compatibility Analysis",
            "Existing Setup Analysis",
            "Discovery Interview Quality",
            "Dynamic Generic Architecture",
            "Mandatory Planning Phase",
            "Visual Architecture Requirements",
            "Human-in-the-Loop Approval",
            "Implementation Quality Rules",
            "Smart Widget Generation",
            "Configuration Management",
            "Additional Architecture Guardrails",
            "Testing and Acceptance Gates",
        ]

        for section in required_sections:
            with self.subTest(section=section):
                self.assertRegex(PROMPT, rf"(?m)^#{{1,2}} {re.escape(section)}$")

    def test_source_of_truth_links_are_present(self):
        required_links = [
            "https://github.com/glanceapp/glance",
            "https://github.com/glanceapp/community-widgets",
            "https://github.com/Panonim/dynacat",
            "https://dynacat.artur.zone/#configuration",
            "https://github.com/glanceapp/glance/blob/main/docs/configuration.md#configuring-glance",
            "https://github.com/glanceapp/glance/blob/main/docs/custom-api.md",
            "https://github.com/glanceapp/glance/blob/main/docs/preconfigured-pages.md",
        ]

        for link in required_links:
            with self.subTest(link=link):
                self.assertIn(link, PROMPT)

    def test_human_approval_gate_blocks_premature_code(self):
        body = normalized(PROMPT)

        required_phrases = [
            "after generating the planning document, stop",
            "ask the user to review and approve",
            "do not generate code before approval",
            "phase 1: discovery",
            "phase 2: planning document",
            "phase 3: user review / approval",
            "phase 4: implementation",
            "phase 5: final optimization review",
        ]

        for phrase in required_phrases:
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, body)

    def test_planning_document_requirements_are_complete(self):
        required_items = [
            "Executive Summary",
            "Goals",
            "Current Problems",
            "Proposed Improvements",
            "Platform Recommendation",
            "Page Hierarchy",
            "Widget Hierarchy",
            "Service Integration Matrix",
            "Folder Structure",
            "Docker Architecture",
            "Backend API Design",
            "Caching Strategy",
            "Theme Strategy",
            "Performance Considerations",
            "Security Considerations",
            "Mobile Responsiveness Strategy",
            "Future Expansion Plan",
        ]

        for item in required_items:
            with self.subTest(item=item):
                self.assertIn(item, PROMPT)

    def test_scenario_adaptive_discovery_topics_are_covered(self):
        required_terms = [
            "Docker",
            "Portainer",
            "Docker Socket Proxy",
            "Kubernetes",
            "ArgoCD",
            "cert-manager",
            "authentication",
            "Authentik",
            "Keycloak",
            "Ollama",
            "OpenWebUI",
            "Plex/Jellyfin",
            "Grafana",
            "Prometheus",
            "Uptime Kuma",
            "VictoriaMetrics",
        ]

        for term in required_terms:
            with self.subTest(term=term):
                self.assertIn(term, PROMPT)

    def test_verification_and_security_gates_are_present(self):
        body = normalized(PROMPT)
        required_phrases = [
            "acceptance criteria",
            "migration and rollback strategy",
            "config validation",
            "polling budgets",
            "cache ttls",
            "secret redaction",
            "cors",
            "ssrf",
            "docker compose config",
            ".env.example",
            "browser verification",
            "what was tested",
            "what was not tested",
        ]

        for phrase in required_phrases:
            with self.subTest(phrase=phrase):
                self.assertIn(phrase, body)


if __name__ == "__main__":
    unittest.main()
