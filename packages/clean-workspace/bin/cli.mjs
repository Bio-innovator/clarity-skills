#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runCli } from '../lib/cli.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');

const exitCode = runCli({
  pkgName: "clean-workspace",
  version: "1.0.0",
  description: "Prevent AI agent temporary file clutter by isolating scratch files upfront and safely cleaning only self-created temp artifacts (Skill + companion always-on Rule). Cross-platform installer.",
  skills: ["clean-workspace"],
  rules: ["clean-workspace"],
  packageRoot,
});

process.exit(exitCode);
