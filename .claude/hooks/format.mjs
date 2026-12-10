#!/usr/bin/env node
// PostToolUse: format the Lua file the agent just edited with StyLua.
// Never fails the tool call; formatting problems surface in `make check`.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const file = input.tool_input?.file_path;
if (!file || !/\.lua$/.test(file)) process.exit(0);

try {
  execFileSync("stylua", [file], {
    cwd: process.env.CLAUDE_PROJECT_DIR || process.cwd(),
    stdio: "ignore",
  });
} catch {
  // ignore: StyLua missing or file not parseable yet
}
process.exit(0);
