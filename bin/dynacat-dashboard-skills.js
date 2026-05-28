#!/usr/bin/env node

const fs = require("fs");
const os = require("os");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..");
const codexHome = process.env.CODEX_HOME || path.join(os.homedir(), ".codex");
const skillsSource = path.join(repoRoot, "skills");
const referencesSource = path.join(repoRoot, "references");
const skillsTarget = path.join(codexHome, "skills");
const packageDataTarget = path.join(codexHome, "dynacat-dashboard");
const referencesTarget = path.join(packageDataTarget, "references");
const agentSource = path.join(repoRoot, "custom-agents", "dynacat-dashboard-architect.md");
const agentTargetDir = path.join(codexHome, "custom-agents");
const agentTarget = path.join(agentTargetDir, "dynacat-dashboard-architect.md");

function copyDir(source, target) {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);
    if (entry.isDirectory()) {
      copyDir(sourcePath, targetPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

function usage() {
  console.log(`Usage:
  npx dynacat-dashboard-skills install

Installs skills into:
  ${skillsTarget}

Installs shared references into:
  ${referencesTarget}

Stages the custom-agent router prompt at:
  ${agentTarget}
`);
}

const command = process.argv[2];

if (!command || command === "--help" || command === "-h") {
  usage();
  process.exit(0);
}

if (command !== "install") {
  console.error(`Unknown command: ${command}`);
  usage();
  process.exit(1);
}

if (!fs.existsSync(skillsSource)) {
  console.error(`Missing skills directory: ${skillsSource}`);
  process.exit(1);
}

copyDir(skillsSource, skillsTarget);

if (fs.existsSync(referencesSource)) {
  copyDir(referencesSource, referencesTarget);
}

fs.mkdirSync(agentTargetDir, { recursive: true });
fs.copyFileSync(agentSource, agentTarget);

console.log("Installed Dynacat dashboard skills.");
console.log(`Skills: ${skillsTarget}`);
console.log(`Shared references: ${referencesTarget}`);
console.log(`Custom-agent router prompt template: ${agentTarget}`);
console.log("");
console.log("Use the skills directly with:");
console.log("  $dynacat-dashboard-discovery");
console.log("  $dynacat-dashboard-planning");
console.log("  $dynacat-dashboard-implementation");
console.log("");
console.log("Custom-agent registration is host-app specific. Import or paste the router prompt template where your custom-agent UI expects instructions.");
