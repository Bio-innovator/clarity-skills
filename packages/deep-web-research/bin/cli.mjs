#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "deep-web-research",
  version: "1.0.0",
  description: "Two-stage AI agent deep web research skill with S/A/B/C source grading, cross-source verification, and search trace reporting. Cross-platform installer for 8+ AI agent platforms.",
  skills: ["deep-web-research"],
  rules: [],
  packageRoot,
});

process.exit(exitCode);
