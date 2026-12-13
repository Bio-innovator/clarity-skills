#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "decision-summary",
  version: "1.0.0",
  description: "Keep AI agent replies clean by consolidating every open question into one numbered decision block with defaults at the end (Skill + companion always-on Rule). Cross-platform installer.",
  skills: ["decision-summary"],
  rules: ["decision-summary"],
  packageRoot,
});

process.exit(exitCode);
