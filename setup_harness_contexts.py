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
    Cria a pasta local 'harness-project-contexts' com templates detalhados.
    """
    project_dir = Path.cwd() / "harness-project-contexts"
    os.makedirs(project_dir, exist_ok=True)
    os.makedirs(project_dir / "References", exist_ok=True)
    
    templates = {
        "brownfield-mapping.md": """# Brownfield Mapping
<!-- Use este arquivo para mapear código legado que precisa ser substituído ou integrado -->
- **Código Antigo:** `src/old_logic.js` -> **Novo Padrão:** `src/services/api.ts`
- **Motivo:** Migração de REST para GraphQL.
- **Exemplo:** "Tudo que estiver em `utils/legacy` deve ser consultado antes de refatorar."
""",
        "code-analysis.md": """# Code Analysis
<!-- Descreva o estado atual do código, gargalos e descobertas técnicas -->
- **Stack:** React + Node.js.
- **Gargalo:** O componente `DataGrid` está renderizando 3x sem necessidade.
- **Descoberta:** O middleware de autenticação precisa de um cache de 5 minutos.
""",
        "coding-principles.md": """# Coding Principles
<!-- Regras de ouro do projeto. O AI seguirá isso cegamente -->
1. **Clean Code:** Nomes de funções devem ser verbos em inglês.
2. **Imutabilidade:** Nunca mutar objetos diretamente; usar `spread` ou `immer`.
3. **Testes:** Todo componente novo DEVE ter um arquivo `.test.tsx`.
""",
        "concerns.md": """# Concerns & Technical Debt
<!-- Preocupações, riscos e dívidas técnicas -->
- [ ] O banco de dados vai aguentar o volume de logs do próximo mês?
- [ ] Segurança: O token JWT no localStorage não é o ideal para produção.
- [ ] Dívida: Refatorar o parser de CSV até o final da sprint.
""",
        "context-limits.md": """# Context Limits
<!-- O que o AI NÃO deve tocar ou os limites deste contexto -->
- **Out-of-Scope:** Não mexer na pasta `src/shared-library` (é um git submodule).
- **Security:** Nunca gerar sugestões que envolvam chaves de API expostas no código.
- **Border:** Este projeto termina na API; o front-end está em outro repo.
""",
        "design.md": """# Design & UX
<!-- Tokens de design, regras visuais e guia de estilo -->
- **Paleta:** Primária `#6366f1`, Secundária `#10b981`.
- **Botões:** Border-radius de 8px e animação de `hover:scale-105`.
- **Efeito:** Usar `glassmorphism` nos modais conforme o template CSS.
""",
        "discuss.md": """# Discussion Points
<!-- Perguntas em aberto para decidir com o usuário -->
- Deveríamos usar Redux Toolkit ou apenas Context API?
- O deploy automático no Vercel é seguro para este cliente?
""",
        "implement.md": """# Implementation Guide
<!-- Passo a passo técnico para implementar novas features -->
1. Criar o schema no Prisma.
2. Rodar `npx prisma migrate dev`.
3. Criar a rota no `express`.
4. Implementar o hook `useData` no front.
""",
        "project-init.md": """# Project Initialization
<!-- Como o projeto começou e qual o seu propósito -->
- **Objetivo:** Criar um dashboard de monitoramento de câmeras RTSP.
- **Stakeholder:** Equipe de Segurança Interna.
- **Data de Início:** 2026-04-18.
""",
        "quick-mode.md": """# Quick Mode
<!-- Instruções curtas para tarefas repetitivas -->
- **Gerar Componente:** `v-comp [nome]` -> gera .tsx + .css + .test.tsx.
- **Build:** `npm run build` seguido de `zip -r output.zip dist`.
""",
        "roadmap.md": """# Roadmap
<!-- Próximos passos e milestones prioritários -->
- [x] Setup do projeto.
- [ ] Integração com Antigravity Contexts.
- [ ] Dashboard de usuários.
- [ ] Deploy v1.0.
""",
        "session-handoff.md": """# Session Handoff
<!-- Onde paramos e o que fazer na próxima vez -->
- **Paramos em:** Finalização do script de setup.
- **Próximo passo:** Criar o README.md do projeto.
- **Contexto:** Os arquivos .md já possuem exemplos, falta o push no git.
""",
        "specify.md": """# Specification
<!-- Requisitos detalhados de uma tarefa específica antes de codar -->
- **Feature:** Login com Google.
- **Requisito 1:** Usar Firebase Auth.
- **Requisito 2:** Salvar apenas o e-mail no DB local.
""",
        "state-management.md": """# State Management
<!-- Como os dados fluem na aplicação -->
- **Global:** React Context para o tema e autenticação.
- **Local:** `useState` para formulários.
- **Server State:** React Query para todas as chamadas de API.
""",
        "tasks.md": """# Task List
<!-- Lista de afazeres imediatos -->
- [ ] Escrever README.md.
- [ ] Commitar alterações iniciais.
- [ ] Testar injeção de contexto no próximo prompt.
""",
        "validate.md": """# Validation & Testing
<!-- Como validar que o que foi feito está correto -->
- Rodar `npm test` e garantir 0 falhas.
- Verificar se o build passa sem warnings (`npm run build`).
- Testar manualmente o fluxo de login em modo incógnito.
""",
        "References/README.md": """# References
Arquivos externos, docs de APIs e links úteis ficam aqui.
"""
    }
    
    for filename, content in templates.items():
        filepath = project_dir / filename
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
                
    print(f"✅ Diretório '{project_dir.name}' atualizado com exemplos explicados.")

if __name__ == "__main__":
    setup_antigravity_knowledge()
    setup_local_harness_folder()
    print("\n🚀 Configuração concluída com templates explicativos.")
