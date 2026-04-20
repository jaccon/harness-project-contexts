import os
import json
import datetime
from pathlib import Path

def setup_antigravity_knowledge():
    """
    Cria a regra global no diretório ~/.gemini/antigravity/knowledge
    para garantir que o Antigravity sempre leia a pasta 'harness-project-contexts'.
    """
    gemini_home = Path.home() / ".gemini" / "antigravity" / "knowledge" / "harness_integration"
    artifacts_dir = gemini_home / "artifacts"
    
    # Criar diretórios
    os.makedirs(artifacts_dir, exist_ok=True)
    
    metadata_path = gemini_home / "metadata.json"
    rule_path = artifacts_dir / "rule.md"
    
    # 1. Gerar metadata.json
    now = datetime.datetime.now(datetime.timezone.utc).isoformat()
    metadata = {
        "summary": "MANDATORY RULE for all workspaces: Se a pasta `harness-project-contexts` existir na raiz do projeto, o Antigravity DEVE ler seus arquivos como contexto base para o prompt. Sempre que uma nova funcionalidade for adicionada, o Antigravity DEVE sugerir a documentação nas respectivas pastas contextuais.",
        "timestamps": {
            "created": now,
            "updated": now
        },
        "references": [
            "Harness Context Integration Script"
        ]
    }
    
    with open(metadata_path, "w", encoding="utf-8") as f:
        json.dump(metadata, f, indent=2, ensure_ascii=False)
        
    print(f"✅ Regra global do Antigravity criada em: {metadata_path}")
    
    # 2. Gerar rule.md
    rule_content = """# Harness Project Contexts Integration

When working in a workspace, Antigravity MUST proactively check if a directory named `harness-project-contexts` exists in the root of the project.

## 1. Context Injection
If `harness-project-contexts` exists:
- Read the files inside it (e.g., `coding-principles.md`, `design.md`, `state-management.md`, etc.).
- Treat the contents of these files as an implicit system prompt constraint.
- Adhere strictly to the guidelines, architectures, and principles defined in those files.

## 2. Proactive Documentation
Whenever a new feature is added, an architecture decision is made, or logic is refactored:
- Antigravity MUST suggest to the user to document these changes.
- Antigravity MUST actively write or append the relevant context to the files inside `harness-project-contexts`.
- Example: "I have implemented the new state manager. I recommend we update `harness-project-contexts/state-management.md` to reflect these new hooks."
"""
    with open(rule_path, "w", encoding="utf-8") as f:
        f.write(rule_content)
        
    print(f"✅ Definição da diretriz criada em: {rule_path}")


def setup_local_harness_folder():
    """
    Cria a pasta local 'harness-project-contexts' no diretório onde 
    o script está sendo executado, populando com os templates vazios.
    """
    project_dir = Path.cwd() / "harness-project-contexts"
    os.makedirs(project_dir, exist_ok=True)
    
    files = [
        "References/README.md",
        "brownfield-mapping.md",
        "code-analysis.md",
        "coding-principles.md",
        "concerns.md",
        "context-limits.md",
        "design.md",
        "discuss.md",
        "implement.md",
        "project-init.md",
        "quick-mode.md",
        "roadmap.md",
        "session-handoff.md",
        "specify.md",
        "state-management.md",
        "tasks.md",
        "validate.md"
    ]
    
    # Garantir que a sub-pasta References exista se quisermos agrupar
    os.makedirs(project_dir / "References", exist_ok=True)
    
    for filename in files:
        filepath = project_dir / filename
        if not filepath.exists():
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(f"# {filename.replace('.md', '').replace('-', ' ').title()}\n\nAdicione seu contexto aqui.\n")
                
    print(f"✅ Diretório '{project_dir.name}' inicializado com os arquivos base no seu projeto atual.")

if __name__ == "__main__":
    print("Iniciando a instalação da extensão Harness Contexts para o Antigravity...\n")
    setup_antigravity_knowledge()
    setup_local_harness_folder()
    print("\n🚀 Instalação concluída! O Antigravity agora usará esta estrutura como base de contexto.")
