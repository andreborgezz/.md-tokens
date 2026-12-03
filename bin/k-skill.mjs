#!/usr/bin/env node
/**
 * k-skill CLI
 * Global CLI to list, search, import, and install skills from knowledge-skills
 * into any project directory.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILLS_ROOT = path.join(REPO_ROOT, "skills");
const RUNTIME_TEMPLATE_DIR = path.join(SKILLS_ROOT, "_template", "runtime");
const IMPORT_SCRIPT = path.join(REPO_ROOT, "scripts", "import-skill.mjs");

const ORIGINS = ["custom", "imported"];

function printHelp() {
  console.log(`k-skill — Knowledge Skills CLI

Usage:
  k-skill list [--origin custom|imported] [--category <name>]
  k-skill search <query> [--origin custom|imported] [--category <name>]
  k-skill use <skill|category/skill|origin/category/skill> [--target <dir>] [--force]
  k-skill import <repo-url|owner/repo> --category <name> [import-options]
  k-skill doctor

Options:
  --origin, -o <type>     Filter by origin: custom | imported
  --category, -c <name>   Filter by category
  --target, -t <dir>      Install destination base dir (default: .agents/skills)
  --force, -f             Overwrite existing destination folder on 'use'
  --help, -h              Show this help`);
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: content };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const kv = trimmed.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    const val = kv[2].replace(/\s+#.*$/, "").trim();
    if (val.startsWith("[") && val.endsWith("]")) {
      data[key] = val
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      data[key] = val.replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: match[2] };
}

function discoverSkills() {
  const skills = [];
  for (const origin of ORIGINS) {
    const originDir = path.join(SKILLS_ROOT, origin);
    if (!fs.existsSync(originDir)) continue;

    const categories = fs
      .readdirSync(originDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
      .map((d) => d.name)
      .sort();

    for (const category of categories) {
      const catDir = path.join(originDir, category);
      const entries = fs
        .readdirSync(catDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
        .map((d) => d.name)
        .sort();

      for (const name of entries) {
        const skillDir = path.join(catDir, name);
        const skillFile = path.join(skillDir, "SKILL.md");
        if (!fs.existsSync(skillFile)) continue;

        const raw = fs.readFileSync(skillFile, "utf8");
        const { data } = parseFrontmatter(raw);
        skills.push({
          origin,
          category,
          name,
          id: `${origin}/${category}/${name}`,
          shortId: `${category}/${name}`,
          dir: skillDir,
          complexity: data.complexity || "medium",
          tags: Array.isArray(data.tags) ? data.tags : [],
          description: data.description || "",
          source: data.source || null,
        });
      }
    }
  }
  return skills;
}

function parseFlags(tokens) {
  const opts = {
    origin: null,
    category: null,
    target: ".agents/skills",
    force: false,
    help: false,
    positional: [],
  };

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "--help" || t === "-h") opts.help = true;
    else if (t === "--force" || t === "-f") opts.force = true;
    else if (t === "--origin" || t === "-o") opts.origin = (tokens[++i] || "").toLowerCase();
    else if (t === "--category" || t === "-c") opts.category = (tokens[++i] || "").toLowerCase();
    else if (t === "--target" || t === "-t") opts.target = tokens[++i] || ".agents/skills";
    else if (t.startsWith("-")) throw new Error(`Unknown option: ${t}`);
    else opts.positional.push(t);
  }

  if (opts.origin && !ORIGINS.includes(opts.origin)) {
    throw new Error(`Invalid --origin '${opts.origin}'. Use: custom | imported`);
  }
  return opts;
}

function filterSkills(skills, opts) {
  return skills.filter((s) => {
    if (opts.origin && s.origin !== opts.origin) return false;
    if (opts.category && s.category !== opts.category) return false;
    return true;
  });
}

function printSkillsList(list) {
  if (list.length === 0) {
    console.log("No skills found.");
    return;
  }

  let currentGroup = "";
  for (const s of list) {
    const group = `${s.origin}/${s.category}`;
    if (group !== currentGroup) {
      if (currentGroup) console.log("");
      console.log(`[${s.origin}] ${s.category}/`);
      currentGroup = group;
    }
    const tagsStr = s.tags.length ? ` (${s.tags.slice(0, 4).join(", ")})` : "";
    const desc = s.description.length > 78 ? `${s.description.slice(0, 75)}...` : s.description;
    console.log(`  - ${s.name} [${s.complexity}]${tagsStr}`);
    if (desc) console.log(`    ${desc}`);
  }
  console.log(`\nTotal: ${list.length} skill(s).`);
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath);
    } else if (entry.isSymbolicLink()) {
      fs.symlinkSync(fs.readlinkSync(srcPath), destPath);
      count++;
    } else {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

function cmdList(tokens) {
  const opts = parseFlags(tokens);
  if (opts.help) return printHelp();
  const filtered = filterSkills(discoverSkills(), opts);
  printSkillsList(filtered);
}

function cmdSearch(tokens) {
  const opts = parseFlags(tokens);
  if (opts.help) return printHelp();
  const query = opts.positional.join(" ").trim().toLowerCase();
  if (!query) {
    throw new Error("Missing search query. Usage: k-skill search <query>");
  }

  const terms = query.split(/\s+/).filter(Boolean);
  const candidates = filterSkills(discoverSkills(), opts);
  const matches = candidates.filter((s) => {
    const haystack = [s.origin, s.category, s.name, s.description, ...s.tags]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });

  printSkillsList(matches);
}

function cmdUse(tokens) {
  const opts = parseFlags(tokens);
  if (opts.help) return printHelp();
  const ref = opts.positional[0];
  if (!ref) {
    throw new Error("Missing skill reference. Usage: k-skill use <skill|category/skill>");
  }

  const normalized = ref.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  const all = discoverSkills();
  const matches = all.filter(
    (s) => s.id === normalized || s.shortId === normalized || s.name === normalized
  );

  if (matches.length === 0) {
    throw new Error(`Skill '${ref}' not found. Run 'k-skill list' to see available skills.`);
  }
  if (matches.length > 1) {
    const ids = matches.map((m) => m.id).join("\n  - ");
    throw new Error(`Ambiguous skill '${ref}'. Specify one of:\n  - ${ids}`);
  }

  const skill = matches[0];
  const baseTarget = path.isAbsolute(opts.target)
    ? opts.target
    : path.resolve(process.cwd(), opts.target);
  const destDir = path.join(baseTarget, skill.name);

  if (fs.existsSync(destDir)) {
    if (!opts.force) {
      throw new Error(`Target already exists: ${destDir}. Use --force to overwrite.`);
    }
    fs.rmSync(destDir, { recursive: true, force: true });
  }

  const copied = copyDirRecursive(skill.dir, destDir);
  const injected = injectPortableRunner(destDir);
  console.log(`Installed '${skill.id}' -> ${destDir} (${copied} file(s)).`);
  if (injected.length > 0) {
    console.log(`Added portable runtime detector: ${injected.join(", ")} in scripts/`);
  }
}

function injectPortableRunner(destDir) {
  const scriptsDir = path.join(destDir, "scripts");
  if (!fs.existsSync(scriptsDir) || !fs.existsSync(RUNTIME_TEMPLATE_DIR)) {
    return [];
  }
  const added = [];
  for (const file of ["run-skill.ps1", "run-skill.sh"]) {
    const src = path.join(RUNTIME_TEMPLATE_DIR, file);
    const dst = path.join(scriptsDir, file);
    if (fs.existsSync(src) && !fs.existsSync(dst)) {
      fs.copyFileSync(src, dst);
      added.push(file);
    }
  }
  return added;
}

function probeRuntime(cmd, args = ["--version"]) {
  try {
    const out = execFileSync(cmd, args, {
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
    });
    return (out || "available").trim().split(/\r?\n/)[0];
  } catch (err) {
    // Java prints version to stderr
    const stderr = err?.stderr ? String(err.stderr).trim().split(/\r?\n/)[0] : "";
    if (err?.status === 0 && stderr) return stderr;
    return null;
  }
}

function cmdDoctor() {
  const checks = [
    ["python", () => probeRuntime("python3") || probeRuntime("python") || probeRuntime("py")],
    ["node", () => probeRuntime("node", ["-v"])],
    ["java", () => probeRuntime("java", ["-version"])],
    ["git", () => probeRuntime("git", ["--version"])],
    ["pwsh", () => probeRuntime("pwsh", ["-v"]) || probeRuntime("powershell", ["-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"])],
  ];
  console.log("Local runtimes:");
  for (const [name, fn] of checks) {
    const res = fn();
    console.log(`  ${name.padEnd(8)}: ${res || "NOT FOUND"}`);
  }
}

function cmdImport(tokens) {
  execFileSync(process.execPath, [IMPORT_SCRIPT, ...tokens], { stdio: "inherit" });
}

function main() {
  const argv = process.argv.slice(2);
  const cmd = argv[0];

  if (!cmd || cmd === "--help" || cmd === "-h" || cmd === "help") {
    printHelp();
    process.exit(0);
  }

  const rest = argv.slice(1);
  if (cmd === "list" || cmd === "ls") {
    cmdList(rest);
  } else if (cmd === "search" || cmd === "find") {
    cmdSearch(rest);
  } else if (cmd === "use" || cmd === "install" || cmd === "add") {
    cmdUse(rest);
  } else if (cmd === "import") {
    cmdImport(rest);
  } else if (cmd === "doctor") {
    cmdDoctor();
  } else {
    throw new Error(`Unknown command '${cmd}'. Run 'k-skill --help' for usage.`);
  }
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
