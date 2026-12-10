#!/usr/bin/env node
// PreToolUse guard: blocks risky shell commands, edits to real secret files, and
// edits to the WoW install outside this addon (other addons, SavedVariables).
// Exit code 2 blocks the tool call and shows stderr to the agent.
import { readFileSync } from "node:fs";
import path from "node:path";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const tool = input.tool_name ?? "";
const args = input.tool_input ?? {};

function block(reason) {
  process.stderr.write(`Blocked by .claude/hooks/guard.mjs: ${reason}\n`);
  process.exit(2);
}

const isSecretFile = (p = "") => /(^|\/)\.env(\.[^/]*)?$/.test(p) && !p.endsWith(".env.example");

// This repo lives at <WoW>/_forever_/Interface/AddOns/WarriorPilotLite, so the game
// install is three levels up. The game rewrites WTF/ (SavedVariables) on logout,
// and the sibling folders are other people's addons.
const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());
const gameDir = path.resolve(projectDir, "..", "..", "..");
const isOtherGameFile = (p = "") => {
  if (!p) return false;
  const full = path.resolve(projectDir, p);
  const inside = (dir) => full === dir || full.startsWith(dir + path.sep);
  return inside(gameDir) && !inside(projectDir);
};

if (tool === "Bash") {
  const cmd = String(args.command ?? "");
  // Direct pushes to main are allowed in this repo (solo addon); force-pushes are not.
  const rules = [
    [/git\s+push\b[^\n]*(\s--force\b|\s-f\b|\s--force-with-lease\b)/, "force-push is not allowed"],
    [/--no-verify\b/, "skipping git hooks is not allowed"],
    [
      /\brm\s+-[a-zA-Z]*r[a-zA-Z]*f?\s+(\/|~|\$HOME|\.\.)(\s|$|\/)/,
      "recursive delete outside the project",
    ],
    [
      /\bgit\s+clean\s+-[a-zA-Z]*f[a-zA-Z]*d|\bgit\s+clean\s+-[a-zA-Z]*d[a-zA-Z]*f/,
      "git clean -fd deletes untracked work",
    ],
    [
      /(cat|less|more|head|tail|cp|mv|source|\.)\s+[^\n|;&]*\.env(\.local|\.production|\.development)?(\s|$)/,
      "reading real .env files is not allowed",
    ],
  ];
  for (const [pattern, reason] of rules) if (pattern.test(cmd)) block(reason);
}

if (["Edit", "Write", "MultiEdit", "NotebookEdit", "Read"].includes(tool)) {
  const p = String(args.file_path ?? args.notebook_path ?? "");
  if (isSecretFile(p)) block(`${p} holds real secrets; use .env.example for documentation`);
  if (tool !== "Read" && isOtherGameFile(p)) {
    block(`${p} is outside this addon: other addons and WTF/ SavedVariables are off limits`);
  }
}

process.exit(0);
