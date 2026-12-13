import fs from 'node:fs';
import path from 'node:path';
import { getHomeDir } from './platforms.mjs';

export function parseRuleSource(rawContent) {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n*([\s\S]*)$/);
  if (!match) {
    return { description: '', body: normalized.trim() + '\n' };
  }
  const fm = match[1];
  const body = match[2].trim() + '\n';
  const descMatch = fm.match(/^description:\s*(.+)$/m);
  const description = descMatch ? descMatch[1].trim() : '';
  return { description, body };
}

export function formatRuleForPlatform(rawContent, format) {
  const { description, body } = parseRuleSource(rawContent);
  if (format === 'antigravity-md') {
    const lines = ['---', 'trigger: always_on'];
    if (description) lines.push(`description: ${description}`);
    lines.push('---', '');
    return lines.join('\n') + body;
  }
  if (format === 'always-apply-md' || format === 'cursor-mdc') {
    const lines = ['---'];
    if (description) lines.push(`description: ${description}`);
    lines.push('alwaysApply: true', '---', '');
    return lines.join('\n') + body;
  }
  return body;
}

function copyDirRecursive(srcDir, destDir, dryRun) {
  const copied = [];
  if (!dryRun) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copied.push(...copyDirRecursive(srcPath, destPath, dryRun));
    } else {
      if (!dryRun) {
        fs.copyFileSync(srcPath, destPath);
      }
      copied.push(destPath);
    }
  }
  return copied;
}

function buildMarkedBlock(ruleName, body) {
  const start = `<!-- clarity-skills:rule:${ruleName}:start -->`;
  const end = `<!-- clarity-skills:rule:${ruleName}:end -->`;
  return `${start}\n${body.trim()}\n${end}`;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function upsertMarkedBlock(filePath, ruleName, body, dryRun) {
  const start = `<!-- clarity-skills:rule:${ruleName}:start -->`;
  const end = `<!-- clarity-skills:rule:${ruleName}:end -->`;
  const block = buildMarkedBlock(ruleName, body);

  let existing = '';
  if (fs.existsSync(filePath)) {
    existing = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  }

  const pattern = new RegExp(
    `${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}`,
    'm'
  );

  let next;
  let action;
  if (pattern.test(existing)) {
    next = existing.replace(pattern, block);
    action = 'updated';
  } else if (existing.trim().length > 0) {
    next = existing.trimEnd() + '\n\n' + block + '\n';
    action = 'appended';
  } else {
    next = block + '\n';
    action = 'created';
  }

  if (!dryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, next, 'utf8');
  }
  return action;
}

function removeMarkedBlock(filePath, ruleName, dryRun) {
  if (!fs.existsSync(filePath)) return 'not-found';
  const existing = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
  const start = `<!-- clarity-skills:rule:${ruleName}:start -->`;
  const end = `<!-- clarity-skills:rule:${ruleName}:end -->`;
  const pattern = new RegExp(
    `\\n?${escapeRegExp(start)}[\\s\\S]*?${escapeRegExp(end)}\\n?`,
    'm'
  );

  if (!pattern.test(existing)) return 'not-found';

  const cleaned = existing.replace(pattern, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!dryRun) {
    if (cleaned.length === 0) {
      fs.unlinkSync(filePath);
      return 'removed-file';
    }
    fs.writeFileSync(filePath, cleaned + '\n', 'utf8');
  }
  return cleaned.length === 0 ? 'removed-file' : 'removed-block';
}

export function runInstall({
  packageRoot,
  selectedSkills,
  selectedRules,
  targets,
  scope = 'global',
  withRules = false,
  dryRun = false,
  projectDir = process.cwd(),
  homeDir,
}) {
  const home = getHomeDir(homeDir);
  const actions = [];
  const notices = [];
  const seenSkillPaths = new Set();
  const seenRuleOps = new Set();

  for (const platform of targets) {
    const skillBase =
      scope === 'global'
        ? platform.skills.global(home)
        : platform.skills.project(projectDir);

    for (const skillName of selectedSkills) {
      const srcDir = path.join(packageRoot, 'skills', skillName);
      const destDir = path.join(skillBase, skillName);
      if (seenSkillPaths.has(destDir)) {
        continue;
      }
      seenSkillPaths.add(destDir);
      copyDirRecursive(srcDir, destDir, dryRun);
      actions.push({
        type: 'skill',
        platform: platform.id,
        name: skillName,
        path: destDir,
        status: dryRun ? 'would-install' : 'installed',
      });
    }

    if (withRules && selectedRules.length > 0) {
      const ruleCfg = platform.rules;
      if (ruleCfg.mode === 'none') {
        notices.push(
          `[${platform.id}] Universal .agents target only installs skills; skip rules.`
        );
        continue;
      }

      if (ruleCfg.mode === 'cursor' && scope === 'global') {
        notices.push(
          `[cursor] Cursor stores global user rules in its app database (not a flat file). Use "--scope project" to write .cursor/rules/*.mdc, or paste the rule text into Cursor Settings -> Rules.`
        );
        continue;
      }

      if (ruleCfg.mode === 'dir' || (ruleCfg.mode === 'cursor' && scope === 'project')) {
        const ruleBase =
          scope === 'global'
            ? ruleCfg.global(home)
            : ruleCfg.project(projectDir);
        for (const ruleName of selectedRules) {
          const srcFile = path.join(packageRoot, 'rules', `${ruleName}.md`);
          const destFile = path.join(ruleBase, `${ruleName}${ruleCfg.ext}`);
          if (seenRuleOps.has(destFile)) continue;
          seenRuleOps.add(destFile);

          const raw = fs.readFileSync(srcFile, 'utf8');
          const formatted = formatRuleForPlatform(raw, ruleCfg.format);
          if (!dryRun) {
            fs.mkdirSync(path.dirname(destFile), { recursive: true });
            fs.writeFileSync(destFile, formatted, 'utf8');
          }
          actions.push({
            type: 'rule',
            platform: platform.id,
            name: ruleName,
            path: destFile,
            status: dryRun ? 'would-install' : 'installed',
          });
        }
      } else if (ruleCfg.mode === 'append-block') {
        const targetFile =
          scope === 'global'
            ? ruleCfg.global(home)
            : ruleCfg.project(projectDir);
        for (const ruleName of selectedRules) {
          const opKey = `${targetFile}::${ruleName}`;
          if (seenRuleOps.has(opKey)) continue;
          seenRuleOps.add(opKey);

          const srcFile = path.join(packageRoot, 'rules', `${ruleName}.md`);
          const raw = fs.readFileSync(srcFile, 'utf8');
          const body = formatRuleForPlatform(raw, 'plain-md');
          const opStatus = upsertMarkedBlock(targetFile, ruleName, body, dryRun);
          actions.push({
            type: 'rule',
            platform: platform.id,
            name: ruleName,
            path: targetFile,
            status: dryRun ? `would-${opStatus}` : opStatus,
          });
        }
      }
    }
  }

  return { actions, notices };
}

export function runUninstall({
  selectedSkills,
  selectedRules,
  targets,
  scope = 'global',
  withRules = false,
  dryRun = false,
  projectDir = process.cwd(),
  homeDir,
}) {
  const home = getHomeDir(homeDir);
  const actions = [];
  const notices = [];
  const seenSkillPaths = new Set();
  const seenRuleOps = new Set();

  for (const platform of targets) {
    const skillBase =
      scope === 'global'
        ? platform.skills.global(home)
        : platform.skills.project(projectDir);

    for (const skillName of selectedSkills) {
      const destDir = path.join(skillBase, skillName);
      if (seenSkillPaths.has(destDir)) continue;
      seenSkillPaths.add(destDir);

      if (fs.existsSync(destDir)) {
        if (!dryRun) {
          fs.rmSync(destDir, { recursive: true, force: true });
        }
        actions.push({
          type: 'skill',
          platform: platform.id,
          name: skillName,
          path: destDir,
          status: dryRun ? 'would-remove' : 'removed',
        });
      } else {
        actions.push({
          type: 'skill',
          platform: platform.id,
          name: skillName,
          path: destDir,
          status: 'not-found',
        });
      }
    }

    if (withRules && selectedRules.length > 0) {
      const ruleCfg = platform.rules;
      if (ruleCfg.mode === 'none') continue;
      if (ruleCfg.mode === 'cursor' && scope === 'global') {
        notices.push(
          `[cursor] Remove global user rules manually from Cursor Settings -> Rules.`
        );
        continue;
      }

      if (ruleCfg.mode === 'dir' || (ruleCfg.mode === 'cursor' && scope === 'project')) {
        const ruleBase =
          scope === 'global'
            ? ruleCfg.global(home)
            : ruleCfg.project(projectDir);
        for (const ruleName of selectedRules) {
          const destFile = path.join(ruleBase, `${ruleName}${ruleCfg.ext}`);
          if (seenRuleOps.has(destFile)) continue;
          seenRuleOps.add(destFile);

          if (fs.existsSync(destFile)) {
            if (!dryRun) {
              fs.unlinkSync(destFile);
            }
            actions.push({
              type: 'rule',
              platform: platform.id,
              name: ruleName,
              path: destFile,
              status: dryRun ? 'would-remove' : 'removed',
            });
          } else {
            actions.push({
              type: 'rule',
              platform: platform.id,
              name: ruleName,
              path: destFile,
              status: 'not-found',
            });
          }
        }
      } else if (ruleCfg.mode === 'append-block') {
        const targetFile =
          scope === 'global'
            ? ruleCfg.global(home)
            : ruleCfg.project(projectDir);
        for (const ruleName of selectedRules) {
          const opKey = `${targetFile}::${ruleName}`;
          if (seenRuleOps.has(opKey)) continue;
          seenRuleOps.add(opKey);

          const status = removeMarkedBlock(targetFile, ruleName, dryRun);
          actions.push({
            type: 'rule',
            platform: platform.id,
            name: ruleName,
            path: targetFile,
            status: dryRun && status !== 'not-found' ? `would-${status}` : status,
          });
        }
      }
    }
  }

  return { actions, notices };
}
