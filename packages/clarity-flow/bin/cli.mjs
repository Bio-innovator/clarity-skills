#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "clarity-flow",
  version: "1.0.0",
  description: "Turn scattered ideas into an executable plan via a six-stage AI agent loop (Capture -> Structure -> Clarify -> Advocate -> Plan -> Compound). Cross-platform installer for 8+ AI agent platforms.",
  skills: ["clarity-flow"],
  rules: [],
  packageRoot,
});

process.exit(exitCode);
