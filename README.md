# Harness Project Contexts System

This project implements a deep integration between development workflows and **Antigravity**. It uses a standardized directory structure to provide architectural context, coding principles, and persistent session states to the AI assistant.

## 🚀 How It Works

The system is based on the `harness-project-contexts` folder. Whenever Antigravity detects this folder in a workspace root, it automatically consumes all `.md` files within it to guide its decisions, suggestions, and implementations.

### Main Components

- **`setup_harness_contexts.py`**: A Python script that initializes the local structure and configures global rules in the Antigravity knowledge directory (`~/.gemini`).
- **`harness-project-contexts/`**: The "brain" of the project. Contains files like `coding-principles.md`, `design.md`, `roadmap.md`, etc. Each file includes comments and examples on how it should be filled.

## 🛠 Installation

1. Clone or copy the `setup_harness_contexts.py` script to your new project's root.
2. Run the installer:
   ```bash
   python3 setup_harness_contexts.py
   ```
3. The script will:
   - Create the `harness-project-contexts` folder with all templates.
   - Configure the global directive in your Antigravity environment.

## 🧠 Contextual Workflow

1. **Session Start:** Antigravity reads the files and understands technical constraints and the roadmap.
2. **Development:** You request new features. The AI implements them following `coding-principles.md`.
3. **Post-Implementation:** The AI will suggest: *"This changes the state architecture, would you like to update `state-management.md`?"*.
4. **Handoff:** At the end of the day, use `session-handoff.md` to save exact progress and ensure the next session starts without losing context.

## 📁 File Structure

| File | Purpose |
| :--- | :--- |
| `coding-principles.md` | Golden rules and code writing standards. |
| `roadmap.md` | Milestone list and project progress. |
| `state-management.md` | Definition of how data is managed. |
| `session-handoff.md` | Context bridge between different chat sessions. |
| `context-limits.md` | Defines what the AI **should not** change. |

---
*Automatically generated to optimize AI-assisted development.*
