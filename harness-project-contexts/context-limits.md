# Context Limits
<!-- What the AI SHOULD NOT touch or the boundaries of this context -->
- **Out-of-Scope:** Do not touch the `src/shared-library` folder (it's a git submodule).
- **Security:** Never generate suggestions that involve exposed API keys in the code.
- **Border:** This project ends at the API; the front-end is in another repo.
