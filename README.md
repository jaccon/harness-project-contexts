# Harness Project Contexts System

This project implements a deep integration between development workflows and Antigravity. It uses a standardized directory structure to provide architectural context, coding principles, and persistent session states to the AI assistant.

## How It Works

The system is based on the harness-project-contexts folder. Whenever Antigravity detects this folder in a workspace root, it automatically consumes all .md files within it to guide its decisions, suggestions, and implementations.

### Main Components

- setup_harness_contexts.py: A Python script that initializes the local structure and configures global rules in the Antigravity knowledge directory (~/.gemini).
- harness-project-contexts/: The brain of the project. Each file inside serves a specific contextual purpose.

## Installation

1. Clone or copy the setup_harness_contexts.py script to your new project's root.
2. Run the installer:
   ```bash
   python3 setup_harness_contexts.py
   ```
3. The script will:
   - Create the harness-project-contexts folder with all templates.
   - Configure the global directive in your Antigravity environment.

## Contextual Workflow

1. Session Start: Antigravity reads the files and understands technical constraints and the roadmap.
2. Development: You request new features. The AI implements them following coding-principles.md.
3. Post-Implementation: The AI will suggest documentation updates based on changes.
4. Handoff: Use session-handoff.md to bridge progress between sessions.

## File Structure and Purposes

| File | Purpose |
| :--- | :--- |
| **brownfield-mapping.md** | Maps legacy code patterns to modern architectures during migration. |
| **code-analysis.md** | Documents technical findings, bottlenecks, and the current state of code. |
| **coding-principles.md** | Standards and golden rules that the AI must follow for all code generation. |
| **concerns.md** | Tracks risks, technical debt, and architectural worries. |
| **context-limits.md** | Defines boundaries and files the AI should not touch or modify. |
| **design.md** | Visual tokens, UI style guides, and UX patterns. |
| **discuss.md** | Records open questions and architecture decisions pending resolution. |
| **implement.md** | Step-by-step guides for implementing complex features or workflows. |
| **project-init.md** | Background info, goals, and initial stakeholder requirements. |
| **quick-mode.md** | Shortcuts and instructions for frequent, repetitive tasks. |
| **roadmap.md** | High-level milestones and priority tracking. |
| **session-handoff.md** | Saves state and progress to resume work in the next session correctly. |
| **specify.md** | Detailed technical specifications for individual features. |
| **state-management.md** | Defines how data flows and how global/server state is handled. |
| **tasks.md** | Current to-do list and immediate actionable items. |
| **validate.md** | Procedures and checklists for testing and verifying new code. |
| **References/README.md** | Catalog for external documentation, links, and API references. |

---
Automatically generated to optimize AI-assisted development.
