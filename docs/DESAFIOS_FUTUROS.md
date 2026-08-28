# 🚀 Desafios Futuros — DIO Explorer

> Lista de desafios técnicos propostos para evoluir o projeto além da v1.2.0.
> Organizados por área e nível de complexidade.
> **Não inclui** itens já documentados em `MELHORIAS.md` ou no roadmap do `mcp/README.md`.

---

## 📋 Índice por Área

- [🏗️ Arquitetura e Infraestrutura](#️-arquitetura-e-infraestrutura)
- [🤖 Inteligência Artificial e MCP](#-inteligência-artificial-e-mcp)
- [📚 Conteúdo e Aprendizado](#-conteúdo-e-aprendizado)
- [🧪 Qualidade e Testes](#-qualidade-e-testes)
- [👤 Experiência do Usuário](#-experiência-do-usuário)
- [🔐 Segurança e Governança](#-segurança-e-governança)
- [🌐 Integração com Ecossistema DIO](#-integração-com-ecossistema-dio)

---

## 🏗️ Arquitetura e Infraestrutura

### D-01 — Pacote `@dio/explorer-core` compartilhado
**Nível:** ⭐⭐⭐ Intermediário

O maior débito técnico atual é a duplicação da lógica de negócio entre `commands/` e
`mcp/src/services.ts`. O desafio é extrair essa lógica para um pacote npm interno
`@dio/explorer-core` que tanto os comandos slash quanto o servidor MCP importem.

**O que implementar:**
- Criar `packages/core/` com workspace npm
- Mover `trilha`, `desafio`, `certificado` e `cards` para o core
- Atualizar `commands/` e `mcp/src/services.ts` para importar do core
- Garantir que ambos os formatos de módulo (CJS e ESM) sejam gerados no build

**Por que importa:** uma mudança na lógica de trilhas hoje precisa ser feita em dois
lugares. Com o core, é feita em um.

---

### D-02 — Pipeline de CI/CD com GitHub Actions
**Nível:** ⭐⭐ Iniciante-Intermediário

Automatizar a validação do projeto a cada Pull Request, garantindo que nenhum merge
quebre os testes ou a compilação.

**O que implementar:**
- Workflow `.github/workflows/ci.yml` que executa `npm test` no projeto raiz
- Job separado que compila e valida `mcp/` com `npm run build`
- Badge de status no `README.md`
- Gate: bloquear merge se cobertura de testes cair abaixo de 70%

---

### D-03 — Containerização com Docker
**Nível:** ⭐⭐ Iniciante-Intermediário

Empacotar o servidor MCP em um container Docker para eliminar o requisito de Node.js
instalado localmente e garantir reprodutibilidade total do ambiente.

**O que implementar:**
- `Dockerfile` multi-stage: build TypeScript → imagem mínima de runtime
- `docker-compose.yml` para desenvolvimento local
- Variáveis de ambiente via `.env` para configurar caminhos
- Publicação da imagem no Docker Hub ou GitHub Container Registry

---

### D-04 — Migração para banco de dados SQLite
**Nível:** ⭐⭐⭐ Intermediário

Substituir `data/trilhas_dio.json` por um banco SQLite para permitir inserção, edição
e remoção de trilhas sem editar código.

**O que implementar:**
- Schema SQL para `trilhas`, `badges`, `lives`, `desafios` e `flash_cards`
- Script de migração que importa o JSON existente para o banco
- Atualizar `services.ts` para usar `better-sqlite3` ou `drizzle-orm`
- Nova ferramenta MCP `admin_trilha` para operações CRUD (com autenticação)

---

## 🤖 Inteligência Artificial e MCP

### D-05 — Ferramenta MCP `avaliar_codigo`
**Nível:** ⭐⭐⭐⭐ Avançado

Adicionar uma ferramenta que recebe código-fonte como entrada, identifica a tecnologia
automaticamente e retorna uma avaliação estruturada: boas práticas, antipadrões, sugestões
de melhoria e pontuação.

**O que implementar:**
- Tool `avaliar_codigo({ codigo: string, tecnologia?: string })`
- Schema de saída: `{ nota: number, pontosFort: string[], melhorias: string[], xpGanho: number }`
- Integração com o modo `gerar` para propor cards baseados nos pontos fracos detectados
- Histórico de avaliações salvo em `docs/avaliacoes/`

---

### D-06 — Ferramenta MCP `sugerir_trilha`
**Nível:** ⭐⭐⭐ Intermediário

Uma ferramenta de recomendação que, dado o perfil do usuário (tecnologias que já conhece,
objetivo de carreira, disponibilidade de horas semanais), sugere a trilha mais adequada
com um plano personalizado.

**O que implementar:**
- Tool `sugerir_trilha({ perfil: string, objetivo: string, horasSemanais: number })`
- Lógica de scoring baseada em pré-requisitos e afinidade entre trilhas
- Geração de roadmap personalizado em Markdown com cronograma estimado
- Integração com `buscar_trilha` para enriquecer as sugestões

---

### D-07 — Ferramenta MCP `comparar_trilhas`
**Nível:** ⭐⭐ Iniciante-Intermediário

Permite comparar duas ou mais trilhas lado a lado em formato de tabela: módulos, XP,
carga horária, badges, pré-requisitos e mercado de trabalho.

**O que implementar:**
- Tool `comparar_trilhas({ tecnologias: string[] })`
- Saída: tabela Markdown com critérios padronizados
- Indicador "mais indicado para iniciantes" vs "maior retorno salarial estimado"

---

### D-08 — Agente de Estudo Autônomo com Multi-Tool
**Nível:** ⭐⭐⭐⭐⭐ Avançado+

Criar um fluxo onde o Bob orquestra múltiplas ferramentas MCP de forma autônoma para
executar uma "sessão de estudo completa" a partir de um único comando do usuário.

**Exemplo de fluxo:**
```
Usuário: "Quero uma sessão de estudo de 30 minutos em Python"

Bob:  1. buscar_trilha({ tecnologia: "Python" })              → contexto da trilha
      2. gerar_cards({ tecnologia: "Python", quantidade: 5 }) → revisão teórica
      3. gerar_desafio({ tecnologia: "Python", nivel: "Básico" }) → prática
      4. [após usuário completar] gerar_certificado(...)       → recompensa
```

**O que implementar:**
- Skill Bob `sessao_estudo.md` com instrução do fluxo orquestrado
- Ferramenta MCP `registrar_progresso` para salvar o estado da sessão
- Relatório final da sessão com XP acumulado e próximos passos sugeridos

---

## 📚 Conteúdo e Aprendizado

### D-09 — Expansão para 15+ tecnologias no `/cards`
**Nível:** ⭐ Iniciante

A base de flash cards atual cobre apenas 4 tecnologias (Python, Java, JavaScript, React).
O JSON de trilhas tem 10+ tecnologias mapeadas sem cards.

**O que implementar:**
- Cards para: Angular, DevOps, Kotlin, Flutter, TypeScript, AWS, Go, Rust
- Mínimo 6 cards por tecnologia, distribuídos em pelo menos 3 categorias
- Seguir o schema `FlashCard` existente — sem mudança de código, apenas dados

---

### D-10 — Sistema de Trilhas Sequenciais com pré-requisitos
**Nível:** ⭐⭐⭐ Intermediário

As trilhas hoje são independentes. O desafio é criar um conceito de **sequência de
trilhas** onde concluir Python habilita Data Science, ou JavaScript habilita React.

**O que implementar:**
- Campos `prerequisitos: string[]` e `desbloqueia: string[]` no JSON de trilhas
- Ferramenta MCP `mapa_trilhas` que retorna o grafo de dependências em Markdown
- Validação no `/certificado`: alertar se pré-requisitos não foram concluídos

---

### D-11 — Banco de desafios externo em JSON
**Nível:** ⭐⭐ Iniciante-Intermediário

Os desafios de `commands/desafio.ts` estão hard-coded no TypeScript. Extraí-los para
`data/desafios_dio.json` permite adicionar novos desafios sem alterar código.

**O que implementar:**
- Schema JSON: `{ id, titulo, tecnologia, nivel, descricao, requisitos, dicas, exemplos, pontos }`
- Migrar os desafios existentes para o arquivo
- Atualizar `commands/desafio.ts` e `mcp/src/services.ts` para carregar do JSON
- Nova ferramenta MCP `listar_desafios` com filtro por tecnologia e nível

---

## 🧪 Qualidade e Testes

### D-12 — Migração de testes para Jest com cobertura real
**Nível:** ⭐⭐ Iniciante-Intermediário

Os testes atuais usam um runner manual com contadores de `passed/failed`. Migrar para
**Jest** traz cobertura de código real, relatórios padronizados e integração com CI.

**O que implementar:**
- Instalar `jest`, `ts-jest` e `@types/jest`
- Converter `tests/*.test.ts` para o padrão Jest (`describe/it/expect`)
- Configurar `--coverage` com threshold mínimo de 80%
- Relatório HTML em `docs/coverage/`

---

### D-13 — Testes de contrato MCP
**Nível:** ⭐⭐⭐ Intermediário

Garantir que o servidor MCP responde corretamente ao protocolo sem precisar de um cliente
real (Bob ou Claude).

**O que implementar:**
- Testes que instanciam o servidor MCP e simulam chamadas JSON-RPC diretamente
- Validar que `ListTools` retorna as 5 ferramentas esperadas
- Validar que cada tool retorna `{ content: [{ type: "text", text: string }] }`
- Validar que erros retornam `McpError` com código correto

---

### D-14 — Testes de paridade Slash ↔ MCP
**Nível:** ⭐⭐⭐ Intermediário

Como a lógica foi duplicada entre `commands/` e `mcp/src/services.ts`, é preciso garantir
que ambas produzem outputs equivalentes para os mesmos inputs.

**O que implementar:**
- Suite que chama `executarComandoTrilha('Python')` e `buscarTrilhaPorTecnologia('Python')` com mesmo input
- Comparar estrutura da saída (seções presentes, não texto literal)
- Executar no CI para detectar divergências silenciosas

---

## 👤 Experiência do Usuário

### D-15 — CLI interativa com `inquirer`
**Nível:** ⭐⭐ Iniciante-Intermediário

Criar uma interface de terminal interativa com menus, autocomplete e navegação por setas
para usuários que não lembram a sintaxe exata dos comandos.

**O que implementar:**
- `cli/index.ts` usando `@inquirer/prompts`
- Menu principal: Trilhas / Desafios / Certificados / Flash Cards
- Seleção de tecnologia via lista interativa (baseada no JSON de trilhas)
- Exibição do resultado com paginação no terminal

---

### D-16 — Exportação de certificados em PDF
**Nível:** ⭐⭐⭐ Intermediário

Certificados são gerados em Markdown, que exige um renderizador. Gerar em PDF torna o
arquivo compartilhável diretamente por e-mail ou LinkedIn.

**O que implementar:**
- Integrar `puppeteer` ou `pdfkit` ao pipeline de geração
- Template HTML com logo DIO e formatação profissional
- Parâmetro `formato: "pdf" | "md"` no comando e na tool MCP
- Salvar ambos `.md` e `.pdf` em `docs/certificados-emitidos/`

---

### D-17 — Dashboard de progresso `/progresso`
**Nível:** ⭐⭐ Iniciante-Intermediário

Novo comando `/progresso <nome>` que gera um relatório pessoal consolidando certificados
emitidos, desafios completados, cards revisados e XP total acumulado.

**O que implementar:**
- Leitura dos arquivos em `docs/certificados-emitidos/` para extrair histórico
- Arquivo `docs/progresso/<nome>.json` para persistir sessões de cards e desafios
- Saída com gráfico de progresso ASCII e próximas conquistas sugeridas

---

## 🔐 Segurança e Governança

### D-18 — Autenticação JWT na API REST futura
**Nível:** ⭐⭐⭐⭐ Avançado

O `mcp/package.json` já inclui `jsonwebtoken`. O desafio é implementar a camada de
autenticação para quando o servidor MCP for exposto via HTTP.

**O que implementar:**
- Endpoint `POST /auth/login` que retorna JWT com claims de usuário
- Middleware de validação de token para rotas protegidas
- Escopos por ferramenta: `read` para buscar trilhas, `write` para gerar certificados
- Rate limiting por usuário autenticado

---

### D-19 — Auditoria de uso das ferramentas MCP
**Nível:** ⭐⭐⭐ Intermediário

Registrar quais ferramentas foram chamadas, com quais parâmetros e qual foi o resultado,
para análise de uso e detecção de abusos.

**O que implementar:**
- Middleware de logging em `mcp/src/index.ts` que intercepta todas as chamadas
- Salvar em `docs/auditoria/YYYY-MM-DD.jsonl` (um JSON por linha)
- Campos: `timestamp`, `tool`, `input_hash`, `success`, `duration_ms`
- Ferramenta MCP `relatorio_uso` que consolida o log do dia

---

### D-20 — Validação de cards gerados por IA
**Nível:** ⭐⭐⭐⭐ Avançado

Cards criados pelo modo `gerar` são não-determinísticos. O desafio é criar um pipeline
de validação antes que um card seja persistido na base permanente.

**O que implementar:**
- Schema Zod estrito para validar o JSON retornado pelo modelo
- Checklist automático: frente tem `?`, verso tem exemplo de código, XP está correto
- Fila de revisão em `docs/cards-pendentes/` para aprovação humana
- Ferramenta MCP `aprovar_card` que move o card validado para a base permanente

---

## 🌐 Integração com Ecossistema DIO

### D-21 — Webhook para notificar a plataforma DIO
**Nível:** ⭐⭐⭐⭐ Avançado

Quando um certificado é gerado ou um desafio é completado, notificar a plataforma DIO
via webhook para que o progresso seja refletido no perfil real do usuário.

**O que implementar:**
- Configuração de `DIO_WEBHOOK_URL` e `DIO_API_KEY` via `.env`
- Payload padronizado: `{ event, user, technology, timestamp, code }`
- Retry automático com backoff exponencial em caso de falha
- Mock do webhook para testes locais

---

### D-22 — Extensão VS Code nativa sem depender do Bob
**Nível:** ⭐⭐⭐⭐⭐ Avançado+

Criar uma extensão VS Code que expõe os comandos diretamente na Command Palette, sem
necessidade do servidor MCP ou do Bob instalado.

**O que implementar:**
- `vscode-dio-explorer/` com `package.json` de extensão VS Code
- Comandos: `DIO: Buscar Trilha`, `DIO: Gerar Desafio`, `DIO: Flash Cards`
- Painel lateral com o plano de estudos renderizado em WebView
- Publicação no VS Code Marketplace

---

### D-23 — Integração com GitHub Student Developer Pack
**Nível:** ⭐⭐⭐⭐ Avançado

Detectar se o usuário tem o GitHub Student Pack e habilitar trilhas premium e desafios
exclusivos automaticamente.

**O que implementar:**
- Autenticação OAuth com GitHub
- Verificação do benefício Student via GitHub Education API
- Flag `premium: true` em trilhas e desafios exclusivos no JSON
- Ferramenta MCP `verificar_beneficios` que retorna o status do pack

---

## 📊 Resumo por Nível

| Nível | Quantidade | IDs |
|---|---|---|
| ⭐ Iniciante | 1 | D-09 |
| ⭐⭐ Iniciante-Intermediário | 7 | D-02, D-03, D-07, D-11, D-12, D-15, D-17 |
| ⭐⭐⭐ Intermediário | 8 | D-01, D-04, D-06, D-10, D-13, D-14, D-19, D-20 |
| ⭐⭐⭐⭐ Avançado | 5 | D-05, D-08, D-18, D-21, D-23 |
| ⭐⭐⭐⭐⭐ Avançado+ | 2 | D-08, D-22 |
| **Total** | **23** | D-01 … D-23 |

---

## 🗺️ Sequência de Implementação Sugerida

Para quem quer seguir uma ordem lógica de dependências:

```
FASE 1 — Base sólida (sem mudança de contrato)
  D-09 (mais cards) ──▶ D-11 (desafios em JSON)

FASE 2 — Qualidade e infraestrutura
  D-12 (Jest) ──▶ D-02 (CI/CD) ──▶ D-13 (testes MCP) ──▶ D-14 (paridade)

FASE 3 — Arquitetura limpa
  D-01 (core compartilhado) ──▶ D-04 (SQLite) ──▶ D-03 (Docker)

FASE 4 — Novas ferramentas MCP
  D-07 (comparar) ──▶ D-06 (sugerir) ──▶ D-05 (avaliar código)

FASE 5 — Automação e IA avançada
  D-19 (auditoria) ──▶ D-20 (validar cards) ──▶ D-08 (agente autônomo)

FASE 6 — Integrações externas
  D-17 (progresso) ──▶ D-16 (PDF) ──▶ D-21 (webhook DIO) ──▶ D-18 (JWT)

FASE 7 — Ecossistema
  D-15 (CLI interativa) ──▶ D-23 (Student Pack) ──▶ D-22 (VS Code extension)
```

---

<div align="center">

**DIO Explorer — Desafios abertos para a comunidade**

*Escolha um desafio, implemente, documente e compartilhe na DIO! 🚀*

**Made with IBM Bob ❤️**

</div>
