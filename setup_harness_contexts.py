import os
import json
import datetime
from pathlib import Path

def setup_antigravity_knowledge():
    """
    Creates the global rule in ~/.gemini/antigravity/knowledge
    to ensure Antigravity always reads the 'harness-project-contexts' folder.
    """
    gemini_home = Path.home() / ".gemini" / "antigravity" / "knowledge" / "harness_integration"
    artifacts_dir = gemini_home / "artifacts"
    
    os.makedirs(artifacts_dir, exist_ok=True)
    
    metadata_path = gemini_home / "metadata.json"
    rule_path = artifacts_dir / "rule.md"
    
    now = datetime.datetime.now(datetime.timezone.utc).isoformat()
    metadata = {
        "summary": "MANDATORY RULE: If 'harness-project-contexts' exists in workspace root, use its .md files as primary context for ALL prompts. Suggest documentation updates after implementing features.",
        "timestamps": {"created": now, "updated": now},
        "references": ["Harness Context Integration System"]
    }
    
    with open(metadata_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
        
    rule_content = """# Harness Project Contexts Integration

When working in a workspace, Antigravity MUST proactively check if a directory named `harness-project-contexts` exists in the root of the project.

## 1. Context Injection
If `harness-project-contexts` exists:
- Read all markdown files within the directory.
- Treat the contents as an implicit system prompt constraint.
- Adhere strictly to the guidelines, architectures, and principles defined in those files.

## 2. Proactive Documentation
Whenever a new feature is added, an architecture decision is made, or logic is refactored:
- Antigravity MUST suggest to the user to document these changes in the corresponding file.
- Example: "Feature X implemented. I recommend updating `harness-project-contexts/roadmap.md` and `harness-project-contexts/implement.md`."
"""
    with open(rule_path, "w", encoding="utf-8") as f:
        f.write(rule_content)

def setup_local_harness_folder():
    """
    Creates the local 'harness-project-contexts' folder with detailed English templates.
    """
    project_dir = Path.cwd() / "harness-project-contexts"
    os.makedirs(project_dir, exist_ok=True)
    os.makedirs(project_dir / "References", exist_ok=True)
    
    templates = {
        "brownfield-mapping.md": """# Brownfield Mapping
<!-- Use this file to map legacy code that needs to be replaced or integrated -->
- **Old Code:** `src/old_logic.js` -> **New Pattern:** `src/services/api.ts`
- **Reason:** Migrating from REST to GraphQL.
- **Example:** "Anything in `utils/legacy` must be consulted before refactoring."
""",
        "code-analysis.md": """# Code Analysis
<!-- Describe the current state of the code, bottlenecks, and technical findings -->
- **Stack:** React + Node.js.
- **Bottleneck:** The `DataGrid` component is rendering 3x unnecessarily.
- **Discovery:** The authentication middleware needs a 5-minute cache.
""",
        "coding-principles.md": """# Coding Principles
<!-- Golden rules for the project. The AI will follow these blindly -->
1. **Clean Code:** Function names must be verbs in English.
2. **Immutability:** Never mutate objects directly; use `spread` or `immer`.
3. **Testing:** Every new component MUST have a `.test.tsx` file.
""",
        "concerns.md": """# Concerns & Technical Debt
<!-- Worries, risks, and technical debts -->
- [ ] Will the database handle the log volume next month?
- [ ] Security: Storing JWT tokens in localStorage is not ideal for production.
- [ ] Debt: Refactor the CSV parser by the end of the sprint.
""",
        "context-limits.md": """# Context Limits
<!-- What the AI SHOULD NOT touch or the boundaries of this context -->
- **Out-of-Scope:** Do not touch the `src/shared-library` folder (it's a git submodule).
- **Security:** Never generate suggestions that involve exposed API keys in the code.
- **Border:** This project ends at the API; the front-end is in another repo.
""",
        "design.md": """# Design & UX
<!-- Design tokens, visual rules, and style guide -->
- **Palette:** Primary `#6366f1`, Secondary `#10b981`.
- **Buttons:** 8px border-radius and `hover:scale-105` animation.
- **Effect:** Use `glassmorphism` in modals as per the CSS template.
""",
        "discuss.md": """# Discussion Points
<!-- Open questions to decide with the user -->
- Should we use Redux Toolkit or just Context API?
- Is automatic deployment to Vercel secure for this client?
""",
        "implement.md": """# Implementation Guide
<!-- Technical step-by-step for implementing new features -->
1. Create schema in Prisma.
2. Run `npx prisma migrate dev`.
3. Create the route in `express`.
4. Implement the `useData` hook in the front-end.
""",
        "project-init.md": """# Project Initialization
<!-- How the project started and its purpose -->
- **Objective:** Create a monitoring dashboard for RTSP cameras.
- **Stakeholder:** Internal Security Team.
- **Start Date:** 2026-04-18.
""",
        "quick-mode.md": """# Quick Mode
<!-- Short instructions for repetitive tasks -->
- **Generate Component:** `v-comp [name]` -> generates .tsx + .css + .test.tsx.
- **Build:** `npm run build` followed by `zip -r output.zip dist`.
""",
        "roadmap.md": """# Roadmap
<!-- Next steps and priority milestones -->
- [x] Project setup.
- [ ] Antigravity Contexts integration.
- [ ] User dashboard.
- [ ] v1.0 Deploy.
""",
        "session-handoff.md": """# Session Handoff
<!-- Where we stopped and what to do next time -->
- **Stopped at:** Setup script finalization.
- **Next Step:** Create the project README.md.
- **Context:** .md files have examples, git push pending.
""",
        "specify.md": """# Specification
<!-- Detailed requirements for a specific task before coding -->
- **Feature:** Google Login.
- **Requirement 1:** Use Firebase Auth.
- **Requirement 2:** Save only the email in the local DB.
""",
        "state-management.md": """# State Management
<!-- How data flows in the application -->
- **Global:** React Context for theme and authentication.
- **Local:** `useState` for forms.
- **Server State:** React Query for all API calls.
""",
        "tasks.md": """# Task List
<!-- Immediate to-do list -->
- [ ] Write README.md.
- [ ] Commit initial changes.
- [ ] Test context injection in the next prompt.
""",
        "validate.md": """# Validation & Testing
<!-- How to validate that what was done is correct -->
- Run `npm test` and ensure 0 failures.
- Check if build passes without warnings (`npm run build`).
- Manually test the login flow in incognito mode.
""",
        "References/README.md": """# References
External files, API docs, and useful links go here.
"""
    }
    
    for filename, content in templates.items():
        filepath = project_dir / filename
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
                
    print(f"✅ Directory '{project_dir.name}' updated with English explanatory templates.")

if __name__ == "__main__":
    setup_antigravity_knowledge()
    setup_local_harness_folder()
    print("\n🚀 Configuration completed with English templates.")
