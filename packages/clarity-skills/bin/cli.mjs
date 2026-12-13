#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "clarity-skills",
  version: "1.0.0",
  description: "Cross-platform AI agent workflow skills & companion rules suite (clarity-flow, deep-web-research, round-memory, decision-summary, clean-workspace) for Antigravity, Claude Code, Codex, Cursor, OpenCode, Gemini CLI, WorkBuddy, and DeepSeek Harness (dsh).",
  skills: ["clarity-flow","deep-web-research","round-memory","decision-summary","clean-workspace"],
  rules: ["decision-summary","clean-workspace"],
  packageRoot,
});

process.exit(exitCode);
