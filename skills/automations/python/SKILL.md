---
name: python
description: Write reliable, maintainable Python automation scripts, CLIs, and data/file pipelines with explicit error handling, type hints, and idempotency. Use when building Python scripts, scrapers, ETL jobs, or CLI tools.
category: automations
tags: [python, automation, cli, scripting, etl]
complexity: medium
version: 1.0.0
---

# Python Automation & Scripting

## When to Use
- Writing automation scripts, CLI tools, scheduled jobs, file/API processors, or glue code.

## Core Standards
1. **Environment & Dependencies**
   - Pin dependencies (`pyproject.toml` / `requirements.txt`) and use virtual environments (`uv`, `venv`).
   - Use `pathlib.Path` instead of string concatenation/`os.path` for cross-platform paths.
2. **Idempotency & Safe Side Effects**
   - Design scripts so re-running them after a partial failure does not duplicate records or corrupt files (check before write, atomic temp-file + `os.replace`, `--dry-run` flag for destructive actions).
3. **Explicit I/O & Error Handling**
   - Always pass `encoding="utf-8"` when opening text files.
   - Set explicit `timeout=` on every `requests`/`httpx` call; implement bounded retries with exponential backoff only for transient errors (429, 5xx).
   - Never use bare `except:`; catch specific exceptions and log actionable context (`logging` module, not `print` for production jobs).
4. **Structure & Typing**
   - Add type hints on function signatures and use `argparse` / `typer` for CLI arguments.
   - Guard script entrypoints with `if __name__ == "__main__":` so functions remain importable and testable.

## Guardrails
- Never hardcode API tokens or passwords; read from environment variables (`os.environ`).
- Never use `shell=True` in `subprocess.run` with untrusted/interpolated input.
