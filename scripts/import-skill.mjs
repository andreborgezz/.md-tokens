#!/usr/bin/env node
/**
 * import-skill.mjs
 * Imports a skill from an external Git repository into skills/<category>/<name>/,
 * preserving all bundled files/software, normalizing SKILL.md frontmatter, and
 * updating INDEX.md.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILLS_DIR = path.join(REPO_ROOT, "skills");
const CUSTOM_DIR = path.join(SKILLS_DIR, "custom");
const IMPORTED_DIR = path.join(SKILLS_DIR, "imported");
const INDEX_PATH = path.join(REPO_ROOT, "INDEX.md");

function printUsage() {
  const categories = listCategories();
  console.log(`Usage:
  k clone <repo-url|owner/repo> [--category <category>] [options]

Options:
  --category, -c <name>   Target category folder under skills/imported/ (default: prompt or 'general')
  --name, -n <name>       Target skill folder name in kebab-case (optional)
  --subpath, -s <path>    Subdirectory inside the source repo containing the skill
  --branch, -b <branch>   Git branch or tag to clone
  --force, -f             Overwrite if skills/imported/<category>/<name> already exists
  --dry-run               Preview actions without modifying the workspace
  --help, -h              Show this help

Existing categories: ${categories.join(", ") || "(none)"}`);
}

function listCategories() {
  const set = new Set();
  for (const base of [CUSTOM_DIR, IMPORTED_DIR]) {
    if (!fs.existsSync(base)) continue;
    for (const d of fs.readdirSync(base, { withFileTypes: true })) {
      if (d.isDirectory() && !d.name.startsWith("_")) set.add(d.name);
    }
  }
  return [...set].sort();
}

function parseArgs(argv) {
  const args = {
    repo: null,
    category: null,
    name: null,
    subpath: null,
    branch: null,
    force: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--help" || token === "-h") {
      args.help = true;
    } else if (token === "--force" || token === "-f") {
      args.force = true;
    } else if (token === "--dry-run") {
      args.dryRun = true;
    } else if (token === "--category" || token === "-c") {
      args.category = argv[++i] ?? null;
    } else if (token === "--name" || token === "-n") {
      args.name = argv[++i] ?? null;
    } else if (token === "--subpath" || token === "-s") {
      args.subpath = argv[++i] ?? null;
    } else if (token === "--branch" || token === "-b") {
      args.branch = argv[++i] ?? null;
    } else if (!token.startsWith("-") && !args.repo) {
      args.repo = token;
    } else {
      throw new Error(`Unknown or unexpected argument: ${token}`);
    }
  }
  return args;
}

function normalizeRepoUrl(input) {
  if (/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(input)) {
    return `https://github.com/${input}.git`;
  }
  return input;
}

function toKebabCase(str) {
  return str
    .trim()
    .toLowerCase()
    .replace(/\.git$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function findSkillDirs(rootDir, maxDepth = 4) {
  const results = [];
  function walk(dir, depth) {
    if (depth > maxDepth) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isFile() && entry.name === "SKILL.md") {
        results.push(dir);
      } else if (entry.isDirectory()) {
        walk(fullPath, depth + 1);
      }
    }
  }
  walk(rootDir, 0);
  return results;
}

function resolveSourceDir(cloneDir, subpath, desiredName) {
  if (subpath) {
    const target = path.resolve(cloneDir, subpath);
    if (!target.startsWith(path.resolve(cloneDir))) {
      throw new Error(`Invalid subpath outside repository: ${subpath}`);
    }
    if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
      throw new Error(`Subpath not found in repository: ${subpath}`);
    }
    return target;
  }

  if (fs.existsSync(path.join(cloneDir, "SKILL.md"))) {
    return cloneDir;
  }

  const skillDirs = findSkillDirs(cloneDir);
  if (skillDirs.length === 1) {
    return skillDirs[0];
  }
  if (skillDirs.length > 1) {
    if (desiredName) {
      const match = skillDirs.find(
        (d) => toKebabCase(path.basename(d)) === toKebabCase(desiredName)
      );
      if (match) return match;
    }
    const rels = skillDirs.map((d) => path.relative(cloneDir, d) || ".");
    throw new Error(
      `Multiple SKILL.md files found. Specify --subpath <dir>:\n  - ${rels.join("\n  - ")}`
    );
  }

  if (fs.existsSync(path.join(cloneDir, "README.md"))) {
    return cloneDir;
  }

  throw new Error(
    "No SKILL.md (or fallback README.md) found in repository. Specify --subpath if nested deeper."
  );
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: content };
  }
  const rawYaml = match[1];
  const body = match[2];
  const data = {};

  for (const line of rawYaml.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const kv = trimmed.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let val = kv[2].replace(/\s+#.*$/, "").trim();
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
  return { data, body };
}

function inferDescription(body, skillName) {
  for (const line of body.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("```") || t.startsWith("---")) continue;
    const clean = t.replace(/[*_`[\]]/g, "").trim();
    if (clean.length > 12) {
      return clean.slice(0, 220);
    }
  }
  return `Imported skill: ${skillName}.`;
}

function buildSkillMarkdown({ rawContent, skillName, category, sourceUrl }) {
  const { data, body } = parseFrontmatter(rawContent);
  const tags = Array.isArray(data.tags) && data.tags.length > 0 ? data.tags : [category];
  const complexity = ["low", "medium", "high"].includes(data.complexity)
    ? data.complexity
    : "medium";
  const version = data.version || "1.0.0";
  const description = (data.description || inferDescription(body, skillName)).replace(/\r?\n/g, " ").trim();

  const frontmatter = [
    "---",
    `name: ${skillName}`,
    `description: ${description}`,
    `category: ${category}`,
    `tags: [${tags.join(", ")}]`,
    `complexity: ${complexity}`,
    `version: ${version}`,
    `source: ${sourceUrl}`,
    "---",
  ].join("\n");

  const trimmedBody = body.replace(/^\r?\n+/, "");
  return {
    markdown: `${frontmatter}\n\n${trimmedBody}`,
    meta: { name: skillName, description, category, tags, complexity, version, source: sourceUrl },
  };
}

function copyDirectoryExact(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  let count = 0;

  for (const entry of entries) {
    if (entry.name === ".git") continue;
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      count += copyDirectoryExact(srcPath, destPath);
    } else if (entry.isSymbolicLink()) {
      const linkTarget = fs.readlinkSync(srcPath);
      fs.symlinkSync(linkTarget, destPath);
      count += 1;
    } else {
      fs.copyFileSync(srcPath, destPath);
      count += 1;
    }
  }
  return count;
}

function updateIndexFile(meta, dryRun) {
  if (!fs.existsSync(INDEX_PATH)) {
    throw new Error(`INDEX.md not found at ${INDEX_PATH}`);
  }
  const content = fs.readFileSync(INDEX_PATH, "utf8");
  const lines = content.split(/\r?\n/);

  const tagsFormatted = meta.tags.map((t) => `\`${t}\``).join(", ");
  const summary =
    meta.description.length > 100
      ? `${meta.description.slice(0, 97).trimEnd()}...`
      : meta.description;
  const newRow = `| [${meta.name}](skills/imported/${meta.category}/${meta.name}/SKILL.md) | \`${meta.complexity}\` | ${tagsFormatted} | ${summary} |`;

  const sectionHeader = `## \`${meta.category}\``;
  const headerIdx = lines.findIndex((l) => l.trim() === sectionHeader);
  const linkPrefix = `| [${meta.name}](`;

  if (headerIdx === -1) {
    const trimmed = content.trimEnd();
    const appended = `${trimmed}\n\n${sectionHeader}\n| Skill | Complexity | Tags | Summary |\n| :--- | :--- | :--- | :--- |\n${newRow}\n`;
    if (!dryRun) fs.writeFileSync(INDEX_PATH, appended, "utf8");
    return newRow;
  }

  let sectionEnd = lines.length;
  for (let i = headerIdx + 1; i < lines.length; i++) {
    if (lines[i].startsWith("## ")) {
      sectionEnd = i;
      break;
    }
  }

  const existingRowIdx = lines.findIndex(
    (l, idx) => idx > headerIdx && idx < sectionEnd && l.startsWith(linkPrefix)
  );

  if (existingRowIdx !== -1) {
    lines[existingRowIdx] = newRow;
  } else {
    let insertAt = sectionEnd;
    while (insertAt > headerIdx + 1 && lines[insertAt - 1].trim() === "") {
      insertAt--;
    }
    lines.splice(insertAt, 0, newRow);
  }

  if (!dryRun) {
    fs.writeFileSync(INDEX_PATH, lines.join("\n"), "utf8");
  }
  return newRow;
}

async function resolveCategory(argCategory) {
  if (argCategory) return toKebabCase(argCategory);
  if (!process.stdin.isTTY) return "general";
  const existing = listCategories();
  if (existing.length > 0) {
    console.log(`Existing categories: ${existing.join(", ")}`);
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = (await rl.question("Category [general]: ")).trim();
    return toKebabCase(answer || "general");
  } finally {
    rl.close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.repo) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const category = await resolveCategory(args.category);
  const repoUrl = normalizeRepoUrl(args.repo);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "import-skill-"));

  try {
    const cloneArgs = ["clone", "--depth", "1"];
    if (args.branch) {
      cloneArgs.push("--branch", args.branch);
    }
    cloneArgs.push(repoUrl, tmpDir);

    console.log(`Cloning ${repoUrl}...`);
    execFileSync("git", cloneArgs, { stdio: "pipe" });

    const sourceDir = resolveSourceDir(tmpDir, args.subpath, args.name);
    const relSubpath = path.relative(tmpDir, sourceDir).replace(/\\/g, "/");
    const inferredName =
      args.name ||
      (relSubpath && relSubpath !== "."
        ? path.basename(sourceDir)
        : path.basename(repoUrl.replace(/\.git$/i, "")));
    const skillName = toKebabCase(inferredName);

    if (!skillName) {
      throw new Error("Could not determine skill name. Pass --name <kebab-case-name>.");
    }

    const destDir = path.join(IMPORTED_DIR, category, skillName);
    if (fs.existsSync(destDir) && !args.force) {
      throw new Error(
        `Destination already exists: skills/imported/${category}/${skillName}. Use --force to overwrite.`
      );
    }

    const skillMdSrc = path.join(sourceDir, "SKILL.md");
    const readmeSrc = path.join(sourceDir, "README.md");
    const rawSkillContent = fs.existsSync(skillMdSrc)
      ? fs.readFileSync(skillMdSrc, "utf8")
      : fs.readFileSync(readmeSrc, "utf8");

    const sourceRef = relSubpath && relSubpath !== "." ? `${repoUrl}#${relSubpath}` : repoUrl;
    const { markdown, meta } = buildSkillMarkdown({
      rawContent: rawSkillContent,
      skillName,
      category,
      sourceUrl: sourceRef,
    });

    if (args.dryRun) {
      console.log("[DRY RUN] Would import skill:");
      console.log(`  Source dir : ${relSubpath || "."}`);
      console.log(`  Target dir : skills/imported/${category}/${skillName}/`);
      console.log(`  INDEX row  : ${updateIndexFile(meta, true)}`);
      return;
    }

    if (fs.existsSync(destDir) && args.force) {
      fs.rmSync(destDir, { recursive: true, force: true });
    }

    const copiedFiles = copyDirectoryExact(sourceDir, destDir);
    fs.writeFileSync(path.join(destDir, "SKILL.md"), markdown, "utf8");
    const indexRow = updateIndexFile(meta, false);

    console.log(`Imported '${skillName}' into skills/imported/${category}/${skillName}/ (${copiedFiles} files copied).`);
    console.log(`Updated INDEX.md: ${indexRow}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
