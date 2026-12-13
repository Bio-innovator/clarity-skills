---
name: clean-workspace
description: >-
  Prevent temporary file clutter in project workspaces without risking accidental deletion.
  Use this skill to isolate one-off scripts, caches, and intermediate artifacts during a task,
  and safely clean up self-created temporary files before finishing.
  Triggers: clean workspace, temp hygiene, cleanup temp files, 清理临时文件, 清理运行垃圾,
  保持目录整洁.
---

# Clean Workspace

## Purpose

AI agents frequently leave behind one-off helper scripts, extracted images, build tests, and debug dumps in project directories. This skill enforces two simple rules so workspaces stay clean with zero risk of deleting user files.

## Core Rules

1. **Isolate upfront**
   - Put all temporary scripts, scratch data, test outputs, and intermediate extractions inside a dedicated temp directory (the agent's system scratch directory, or `<workspace>/.tmp/` when workspace-local execution is required).
   - Never drop temporary files into the project root or alongside user deliverables.
2. **Track and clean only self-created temp files**
   - Before ending a substantive task, delete the temporary files you created inside the workspace during this task (and remove `.tmp/` if empty).
   - Keep intentional deliverables, user source files, and persistent memory/archive files untouched.
3. **Zero silent deletion of existing files**
   - Never delete any pre-existing file, lockfile, or ambiguous artifact without listing exact paths and obtaining explicit user confirmation first.

## Checklist Before Final Reply

- [ ] No stray one-off `.py` / `.js` / `.sh` helper scripts left in the workspace root.
- [ ] No leftover debug logs, test outputs, or extracted temp folders inside the workspace.
- [ ] Any suggested cleanup of pre-existing user files is listed in the confirmation block rather than executed silently.

## Tip for Always-On Use

Skills load on demand. To keep temporary file hygiene active automatically on every turn across all projects, install the companion always-on rule (`--with-rules` via the CLI) into your agent's rules directory or instructions file (e.g., `~/.gemini/config/rules/`, `~/.claude/rules/`, `.cursor/rules/`, `AGENTS.md`, or `GEMINI.md`).
