#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "round-memory",
  version: "1.0.0",
  description: "Three-tier project memory skill (NOW.md, PROFILE.md, tasks/) with Coordinator/Specialist multi-conversation boundaries for AI agents. Cross-platform installer for 8+ AI agent platforms.",
  skills: ["round-memory"],
  rules: [],
  packageRoot,
});

process.exit(exitCode);
