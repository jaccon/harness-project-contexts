# Harness Project Contexts System

Este projeto implementa uma integração profunda entre o fluxo de desenvolvimento e o **Antigravity**. Ele utiliza uma estrutura de diretórios padronizada para fornecer contexto arquitetural, princípios de código e estados de sessão constantes para o assistente de IA.

## 🚀 Como Funciona

O sistema baseia-se na pasta `harness-project-contexts`. Sempre que o Antigravity detecta esta pasta na raiz de um workspace, ele consome automaticamente todos os arquivos `.md` contidos nela para pautar suas decisões, sugestões e implementações.

### Componentes Principais

- **`setup_harness_contexts.py`**: Script Python que inicializa a estrutura local no projeto e configura as regras globais no diretório de conhecimento do Antigravity (`~/.gemini`).
- **`harness-project-contexts/`**: O "cérebro" do projeto. Contém arquivos como `coding-principles.md`, `design.md`, `roadmap.md`, etc. Cada arquivo possui comentários e exemplos de como deve ser preenchido.

## 🛠 Instalação

1. Clone ou copie o script `setup_harness_contexts.py` para a raiz do seu novo projeto.
2. Execute o instalador:
   ```bash
   python3 setup_harness_contexts.py
   ```
3. O script irá:
   - Criar a pasta `harness-project-contexts` com todos os templates.
   - Configurar a diretriz global no seu ambiente Antigravity.

## 🧠 Fluxo de Trabalho Contextual

1. **Início da Sessão:** O Antigravity lê os arquivos e entende as restrições técnicas e o roadmap.
2. **Desenvolvimento:** Você solicita novas features. O AI implementa seguindo os `coding-principles.md`.
3. **Pós-Implementação:** O AI irá sugerir: *"Isto altera a arquitetura de estado, deseja atualizar `state-management.md`?"*.
4. **Handoff:** Ao final do dia, use o `session-handoff.md` para salvar o progresso exato e garantir que a próxima sessão comece sem perda de contexto.

## 📁 Estrutura de Arquivos

| Arquivo | Propósito |
| :--- | :--- |
| `coding-principles.md` | Regras de ouro e padrões de escrita de código. |
| `roadmap.md` | Lista de milestones e progresso do projeto. |
| `state-management.md` | Definição de como os dados são gerenciados. |
| `session-handoff.md` | Ponte de contexto entre diferentes sessões de chat. |
| `context-limits.md` | Define o que o AI **não** deve alterar. |

---
*Gerado automaticamente para otimizar o desenvolvimento assistido por IA.*
