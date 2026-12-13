---
description: Keep workspaces free of leftover temporary files by isolating scratch artifacts upfront and safely cleaning self-created temp files upon task completion.
---

# Clean Workspace Rule

- **Isolate before creating**: Write one-off scripts, test downloads, extracted media, and intermediate artifacts to a dedicated scratch/temp directory (e.g., the agent scratch folder or `.tmp/`), never into the project root.
- **Clean only what you created**: Before concluding a task, remove any temporary files or `.tmp/` artifacts that you created inside the workspace during the task.
- **Never delete pre-existing user files silently**: If cleanup would touch any file that existed before your task (or that you are not 100% certain is disposable), list those files and ask for explicit user confirmation first.
