const assert = require("assert");
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const PROMPT = fs.readFileSync(path.join(ROOT, "AGENTS.md"), "utf8");
const SKILL_NAMES = [
  "dynacat-dashboard-discovery",
  "dynacat-dashboard-planning",
  "dynacat-dashboard-implementation",
];

const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

function normalized(text) {
  return text.toLowerCase().replace(/\s+/g, " ");
}

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files;
}

test("required AGENTS.md sections exist", () => {
  const requiredSections = [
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
  ];

  for (const section of requiredSections) {
    assert.match(PROMPT, new RegExp(`^#{1,2} ${section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "m"));
  }
});

test("source-of-truth links are present", () => {
  const requiredLinks = [
    "https://github.com/glanceapp/glance",
    "https://github.com/glanceapp/community-widgets",
    "https://github.com/Panonim/dynacat",
    "https://dynacat.artur.zone/#configuration",
    "https://github.com/glanceapp/glance/blob/main/docs/configuration.md#configuring-glance",
    "https://github.com/glanceapp/glance/blob/main/docs/custom-api.md",
    "https://github.com/glanceapp/glance/blob/main/docs/preconfigured-pages.md",
  ];

  for (const link of requiredLinks) {
    assert(PROMPT.includes(link), `missing link: ${link}`);
  }
});

test("human approval gate blocks premature code", () => {
  const body = normalized(PROMPT);
  const requiredPhrases = [
    "after generating the planning document, stop",
    "ask the user to review and approve",
    "do not generate code before approval",
    "phase 1: discovery",
    "phase 2: planning document",
    "phase 3: user review / approval",
    "phase 4: implementation",
    "phase 5: final optimization review",
  ];

  for (const phrase of requiredPhrases) {
    assert(body.includes(phrase), `missing phrase: ${phrase}`);
  }
});

test("planning document requirements are complete", () => {
  const requiredItems = [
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
  ];

  for (const item of requiredItems) {
    assert(PROMPT.includes(item), `missing planning item: ${item}`);
  }
});

test("scenario-adaptive discovery topics are covered", () => {
  const requiredTerms = [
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
  ];

  for (const term of requiredTerms) {
    assert(PROMPT.includes(term), `missing scenario term: ${term}`);
  }
});

test("verification and security gates are present", () => {
  const body = normalized(PROMPT);
  const requiredPhrases = [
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
  ];

  for (const phrase of requiredPhrases) {
    assert(body.includes(phrase), `missing phrase: ${phrase}`);
  }
});

test("split skills exist and have metadata", () => {
  for (const skillName of SKILL_NAMES) {
    const skillPath = path.join("skills", skillName, "SKILL.md");
    assert(exists(skillPath), `missing skill: ${skillPath}`);
    const skillText = read(skillPath);

    assert(skillText.includes(`name: ${skillName}`), `missing name for ${skillName}`);
    assert(skillText.includes("description:"), `missing description for ${skillName}`);
    assert(!skillText.includes("[TODO:"), `TODO left in ${skillName}`);
    assert(
      exists(path.join("skills", skillName, "agents", "openai.yaml")),
      `missing openai.yaml for ${skillName}`,
    );
    assert(skillText.includes("references/source-of-truth.md"));
    assert(
      skillText.split(/\r?\n/).length <= 500,
      `${skillName} SKILL.md should stay concise`,
    );
  }

  assert(exists("references/source-of-truth.md"), "missing shared source of truth");

  for (const skillName of SKILL_NAMES) {
    assert(
      !exists(path.join("skills", skillName, "references", "source-of-truth.md")),
      "source-of-truth.md must stay centralized under references/",
    );
  }
});

test("custom agent routes to skills", () => {
  const routerPath = "custom-agents/dynacat-dashboard-architect.md";
  assert(exists(routerPath), "missing custom-agent router");
  const routerText = read(routerPath);

  for (const skillName of SKILL_NAMES) {
    assert(routerText.includes(`$${skillName}`), `router missing ${skillName}`);
  }

  assert(routerText.includes("Do not skip the approval gate"));
});

test("skills follow best-practice patterns", () => {
  const requiredBySkill = {
    "dynacat-dashboard-discovery": [
      "Progress:",
      "## Defaults",
      "## Gotchas",
      "Discovery Summary Format",
    ],
    "dynacat-dashboard-planning": [
      "Progress:",
      "## Gotchas",
      "Service Integration Matrix",
      "Approval Gate",
    ],
    "dynacat-dashboard-implementation": [
      "Progress:",
      "## Gotchas",
      "## Validation",
      "Final Optimization Review",
    ],
  };

  for (const [skillName, phrases] of Object.entries(requiredBySkill)) {
    const skillText = read(path.join("skills", skillName, "SKILL.md"));
    for (const phrase of phrases) {
      assert(skillText.includes(phrase), `${skillName} missing ${phrase}`);
    }
  }
});

test("npx installer artifacts exist", () => {
  const packageText = read("package.json");
  const installerText = read("bin/dynacat-dashboard-skills.js");

  assert(packageText.includes("dynacat-dashboard-skills"));
  assert(packageText.includes('"bin"'));
  assert(installerText.includes("npx dynacat-dashboard-skills install"));
  assert(installerText.includes("Custom-agent registration is host-app specific"));
});

test("installer copies skills, shared references, and agent template", () => {
  const codexHome = fs.mkdtempSync(path.join(os.tmpdir(), "dynacat-skill-test-"));
  try {
    const result = spawnSync(
      process.execPath,
      ["bin/dynacat-dashboard-skills.js", "install"],
      {
        cwd: ROOT,
        env: { ...process.env, CODEX_HOME: codexHome },
        encoding: "utf8",
      },
    );

    assert.strictEqual(result.status, 0, result.stderr || result.stdout);
    assert(result.stdout.includes("Installed Dynacat dashboard skills"));

    for (const skillName of SKILL_NAMES) {
      assert(
        fs.existsSync(path.join(codexHome, "skills", skillName, "SKILL.md")),
        `installer missed ${skillName}`,
      );
    }

    assert(
      fs.existsSync(path.join(codexHome, "dynacat-dashboard", "references", "source-of-truth.md")),
      "installer missed shared references",
    );
    assert(
      fs.existsSync(path.join(codexHome, "custom-agents", "dynacat-dashboard-architect.md")),
      "installer missed custom-agent router",
    );
  } finally {
    fs.rmSync(codexHome, { recursive: true, force: true });
  }
});

test("agent-agnostic adapters exist", () => {
  const expectedFiles = [
    "AGENTS.md",
    "CLAUDE.md",
    "OPENCODE.md",
    ".cursor/rules/dynacat-dashboard.mdc",
    ".windsurf/rules/dynacat-dashboard.md",
    ".windsurfrules",
    ".github/copilot-instructions.md",
  ];

  for (const filePath of expectedFiles) {
    assert(exists(filePath), `missing adapter: ${filePath}`);
  }
});

test("README documents install, usage, and support", () => {
  const readme = read("README.md");
  const requiredPhrases = [
    "npx dynacat-dashboard-skills install",
    "Usage Examples",
    "Agent and Orchestrator Support",
    "Squad / `.squad`",
    "Codex",
    "Claude Code",
    "Cursor",
    "Windsurf",
    "GitHub Copilot",
    "OpenCode",
    "Other agents",
  ];

  for (const phrase of requiredPhrases) {
    assert(readme.includes(phrase), `README missing ${phrase}`);
  }
});

test("no duplicate text files", () => {
  const allowedExtensions = new Set([".md", ".mdc", ".yaml", ".json", ".js", ".py", ""]);
  const hashes = new Map();

  for (const filePath of walk(ROOT)) {
    const relativeParts = path.relative(ROOT, filePath).split(path.sep);
    if (relativeParts.includes(".git") || relativeParts.includes("__pycache__")) continue;
    if (!allowedExtensions.has(path.extname(filePath))) continue;

    const digest = crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
    const relativePath = path.relative(ROOT, filePath).split(path.sep).join("/");
    hashes.set(digest, [...(hashes.get(digest) || []), relativePath]);
  }

  const duplicates = [...hashes.values()].filter((paths) => paths.length > 1);
  assert.deepStrictEqual(duplicates, []);
});

let failures = 0;

for (const { name, fn } of tests) {
  try {
    fn();
    console.log(`ok - ${name}`);
  } catch (error) {
    failures += 1;
    console.error(`not ok - ${name}`);
    console.error(error.stack || error.message || error);
  }
}

console.log(`\n${tests.length - failures}/${tests.length} tests passed`);

if (failures > 0) {
  process.exit(1);
}
