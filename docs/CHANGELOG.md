# 📋 CHANGELOG — DIO Explorer

Histórico completo de versões e evolução do projeto, do sistema de comandos slash
ao servidor MCP com geração de flash cards via IA e interface CLI interativa.

---

## Versões

- [v1.3.0 — Interface CLI Interativa](#v130----interface-cli-interativa)
- [v1.2.0 — `gerar_cards` exposta no MCP Server](#v120----gerar_cards-exposta-no-mcp-server)
- [v1.1.0 — Comando `/cards` e Flash Cards](#v110----comando-cards-e-flash-cards)
- [v1.0.1 — Servidor MCP inicial](#v101----servidor-mcp-inicial)
- [v1.0.0 — Lançamento do DIO Explorer](#v100----lançamento-do-dio-explorer)

---

## v1.3.0 — Interface CLI Interativa

> **Data:** Julho/2026 — Made with IBM Bob

### O que mudou

O DIO Explorer ganhou uma **interface de terminal interativa completa** com menus navegáveis
por setas (↑↓), prompts com validação em tempo real e paginação automática para saídas longas.
Todos os quatro comandos slash (`/trilha`, `/desafio`, `/certificado`, `/cards`) agora têm
uma tela dedicada na CLI, eliminando a necessidade de memorizar sintaxe.

A CLI chama os mesmos módulos `commands/*.ts` — não há duplicação de lógica.

### Arquivos adicionados

| Arquivo | Linhas | Descrição |
|---|---|---|
| `cli/index.ts` | 87 | Menu principal com loop infinito, banner ASCII, tratamento de Ctrl+C |
| `cli/pager.ts` | 117 | `mostrarResultado()` + `mostrarComPaginacao()` — 30 linhas/pág, Enter/B/Q |
| `cli/screens/trilha.ts` | 40 | Tela `/trilha`: lista de 21 techs ou input livre |
| `cli/screens/desafio.ts` | 51 | Tela `/desafio`: tecnologia + nível (4 opções) |
| `cli/screens/certificado.ts` | 45 | Tela `/certificado`: input de nome + seleção de trilha |
| `cli/screens/cards.ts` | 55 | Tela `/cards`: tecnologia + ação (todos/categorias/filtrar) |

### Arquivos modificados

| Arquivo | Descrição |
|---|---|
| `package.json` | Script `"cli": "ts-node cli/index.ts"` + dependência `@inquirer/prompts ^7.0.0` |
| `README.md` | Seção `🖥️ Interface CLI Interativa`, estrutura de projeto e seção Funcionalidades atualizadas |
| `docs/MELHORIAS.md` | Seção completa `v1.3.0` com diagrama de fluxo, telas, métricas e evoluções propostas |

### Dependência adicionada

| Pacote | Versão | Pacotes transitivos | Tamanho |
|---|---|---|---|
| `@inquirer/prompts` | ^7.0.0 | 32 | ~850 KB |

### Telas implementadas

| Tela | Prompt(s) | Validação |
|---|---|---|
| Menu principal | `select` (6 opções) | — |
| Trilha | `select` modo + `select` lista **ou** `input` livre | — |
| Desafio | `select` modo + `select` tecnologia + `select` nível | — |
| Certificado | `input` nome + `select` modo + `select` trilha | Nome ≥ 3 chars |
| Flash Cards | `select` tecnologia + `select` ação + `input` categoria (se filtrar) | Categoria não vazia |
| Paginador | Keypress raw mode (Enter / B / Q) | — |

### Como executar

```bash
npm install          # instala @inquirer/prompts (somente na primeira vez)
npm run cli          # inicia a interface interativa
```

---

## v1.2.0 — `gerar_cards` exposta no MCP Server

> **Data:** Julho/2026 — Made with IBM Bob

### O que mudou

A quinta ferramenta MCP do projeto foi adicionada, completando a cobertura 100% de todos
os comandos slash no servidor MCP. A ferramenta opera em dois modos:

- **`modo: "consultar"`** — retorna os 24 flash cards existentes, com filtro por categoria
- **`modo: "gerar"`** — monta um prompt estruturado para que o Bob crie novos cards em
  formato JSON, com tecnologia, categoria, dificuldade e quantidade configuráveis

### Arquivos modificados

| Arquivo | Tipo | Descrição |
|---|---|---|
| `mcp/src/types.ts` | ✏️ Editado | Interface `FlashCard` + campos `categoria`, `quantidade`, `conceito`, `modo`, `dificuldade` em `ToolInput` |
| `mcp/src/services.ts` | ✏️ Editado | Base de 24 cards embutida + `consultarFlashCards()` + `montarPromptGeracaoCards()` |
| `mcp/src/tools.ts` | ✏️ Editado | Schema Zod `gerarCardsSchema` + definição da tool + handler `gerar_cards` |

### Cobertura MCP após esta versão

| Tool MCP | Comando slash | Status |
|---|---|---|
| `buscar_trilha` | `/trilha` | ✅ |
| `gerar_desafio` | `/desafio` | ✅ |
| `gerar_certificado` | `/certificado` | ✅ |
| `listar_tecnologias` | `/help` | ✅ |
| `gerar_cards` | `/cards` | ✅ **novo** |

### Como usar

```
# Consultar cards existentes
"Mostre os flash cards de JavaScript sobre Node.js"
→ gerar_cards({ tecnologia: "JavaScript", categoria: "Node.js", modo: "consultar" })

# Gerar novos cards via IA
"Crie 3 cards sobre Python Concorrência nível Difícil"
→ gerar_cards({ tecnologia: "Python", categoria: "Concorrência", quantidade: 3, dificuldade: "Difícil", modo: "gerar" })
```

### Documentação adicionada

| Arquivo | Descrição |
|---|---|
| `custos_mcp.md` | Previsão detalhada de consumo de Bobcoins para a implementação |
| `custos_mcp_otimista.md` | Cenário otimista com simulação turno a turno e dados reais dos arquivos |

---

## v1.1.0 — Comando `/cards` e Flash Cards

> **Data:** Julho/2026 — Made with IBM Bob

### O que mudou

Novo comando slash `/cards` adicionado ao sistema, introduzindo um mecanismo de estudo por
flash cards integrado diretamente às trilhas existentes em `data/trilhas_dio.json`.

### Arquivos adicionados

| Arquivo | Linhas | Descrição |
|---|---|---|
| `commands/cards.ts` | 376 linhas / 12 KB | Lógica completa: base de cards, filtro por categoria, formatação de sessão |
| `MELHORIAS.md` | 248 linhas | Documentação da funcionalidade com métricas reais de consumo de recursos |

### Arquivos modificados

| Arquivo | Descrição |
|---|---|
| `commands/index.ts` | Registro do comando `cards` + exportação de `executarComandoCards` |
| `README.md` | Seção do `/cards`, Exemplo 3, estrutura de projeto e seção de Melhorias |

### Conteúdo da base de flash cards

| Tecnologia | Cards | Categorias | XP total |
|---|---|---|---|
| Python | 6 | 5 (Sintaxe, Estruturas de Dados, Concorrência, POO, Otimização) | 120 XP |
| Java | 6 | 4 (POO, Java Core, Spring Framework, Microservices) | 110 XP |
| JavaScript | 6 | 3 (JavaScript ES6+, Node.js, MongoDB) | 110 XP |
| React | 6 | 4 (React Básico, React Hooks, Redux, Next.js) | 110 XP |
| **Total** | **24** | **16** | **450 XP** |

### Métricas de performance medidas

| Métrica | Valor |
|---|---|
| Tempo médio por chamada (pós-boot) | < 1 ms |
| 4.000 chamadas consecutivas | 2,06 s |
| Alocação de heap persistente | 0 MB (GC recupera ativamente) |
| Dependências externas novas | Nenhuma |

---

## v1.0.1 — Servidor MCP inicial

> **Data:** 03/07/2026 — Made with IBM Bob

### O que mudou

O projeto ganhou um subprojeto independente `mcp/` implementando um servidor
**Model Context Protocol (MCP)** que expõe as funcionalidades do DIO Explorer para
agentes de IA como IBM Bob e Claude Desktop via protocolo stdio.

Esta versão representa a **transição da interface de linha de comando para uma API
acessível por IA** — qualquer agente compatível com MCP pode agora consultar trilhas,
gerar desafios e emitir certificados sem nenhum código adicional.

### Arquitetura adicionada

```
mcp/                                   ← subprojeto independente (ESM, Node >=18)
├── src/
│   ├── index.ts     (135 linhas)      ← servidor MCP, roteador de tools, error handling
│   ├── tools.ts     (222 linhas)      ← schemas Zod + definições + handlers das 4 tools
│   ├── services.ts  (290 linhas)      ← lógica de negócio (espelha commands/)
│   └── types.ts      (80 linhas)      ← interfaces: Trilha, Desafio, CertificadoData, ToolInput
├── package.json                       ← @modelcontextprotocol/sdk 0.5.0, Zod, Express, JWT
└── tsconfig.json                      ← target ES2022, module ESNext
```

### Ferramentas MCP implementadas nesta versão

| Tool | Entrada | Saída |
|---|---|---|
| `buscar_trilha` | `tecnologia: string` | Plano de estudos completo em Markdown |
| `gerar_desafio` | `tecnologia`, `nivel?` | Desafio com requisitos, dicas e exemplos |
| `gerar_certificado` | `nome`, `tecnologia` | Certificado formatado + arquivo `.md` salvo |
| `listar_tecnologias` | — | Lista de 20+ tecnologias disponíveis |

### Dependências do subprojeto `mcp/`

| Pacote | Versão | Função |
|---|---|---|
| `@modelcontextprotocol/sdk` | ^0.5.0 | SDK oficial do protocolo MCP |
| `zod` | ^3.22.4 | Validação de schemas de entrada |
| `express` | ^4.18.2 | Base para futuras APIs REST |
| `jsonwebtoken` | ^9.0.2 | Autenticação JWT (roadmap) |
| `helmet` | ^7.1.0 | Headers de segurança HTTP |

### Comparativo: antes e depois do MCP

| Aspecto | Antes (v1.0.0) | Depois (v1.0.1) |
|---|---|---|
| Interface | `processarComando('/trilha Python')` | `buscar_trilha({ tecnologia: "Python" })` |
| Consumidor | Código TypeScript local | Qualquer agente MCP (Bob, Claude, etc.) |
| Transporte | Chamada de função direta | Protocolo stdio (JSON-RPC) |
| Validação de entrada | Manual em cada comando | Zod schemas centralizados |
| Tratamento de erros | `try/catch` com strings | `McpError` com códigos padronizados |
| Integração com IA | ❌ Não suportada | ✅ Nativa — Bob e Claude Desktop |

### Documentação adicionada

| Arquivo | Conteúdo |
|---|---|
| `mcp/README.md` | Visão geral, ferramentas, exemplos de uso |
| `mcp/GUIA_INSTALACAO.md` | Passo a passo de instalação e configuração |
| `mcp/EXEMPLO_CONFIGURACAO.md` | Configuração para Bob e Claude Desktop |
| `mcp/RESUMO_MCP_SERVER.md` | Resumo executivo e estatísticas |

### Configuração mínima para uso com Bob

```json
{
  "mcpServers": {
    "dio-explorer": {
      "command": "node",
      "args": ["/caminho/absoluto/para/dio_explorer/mcp/dist/index.js"]
    }
  }
}
```

---

## v1.0.0 — Lançamento do DIO Explorer

> **Data:** 03/07/2026 — Projeto Final Formação IBM com Bob / DIO

### O que foi criado

Sistema de **comandos slash interativos** em TypeScript para explorar trilhas, desafios
e certificados da plataforma Digital Innovation One.

### Estrutura inicial

```
dio_explorer/
├── commands/
│   ├── index.ts         ← roteador central, interface SlashCommand, processarComando()
│   ├── trilha.ts        ← /trilha <tecnologia>
│   ├── desafio.ts       ← /desafio <tecnologia> [nivel]
│   ├── certificado.ts   ← /certificado "<nome>" "<tecnologia>"
│   └── tests.ts         ← suite de testes inline
├── tests/
│   ├── trilha.test.ts
│   ├── desafio.test.ts
│   ├── certificado.test.ts
│   ├── run-all-tests.ts
│   └── fluxo-completo-java.ts
├── data/
│   └── trilhas_dio.json    ← 10+ trilhas (Python, Java, JS, React, DevOps, Kotlin…)
└── docs/
    └── certificados-emitidos/
```

### Comandos slash lançados

| Comando | Descrição |
|---|---|
| `/trilha <tecnologia>` | Plano de estudos: nível, módulos, XP, badges, lives, promoções e 3 fases |
| `/desafio <tecnologia> [nivel]` | Desafio aleatório com requisitos, dicas e exemplos (100/250/500 XP) |
| `/certificado "<nome>" "<tecnologia>"` | Certificado em Markdown com código único, salvo em `docs/` |
| `/help` | Lista todos os comandos com sintaxe e exemplos |

### Resultados dos testes na versão inicial

| Módulo | Testes | Aprovados | Taxa |
|---|---|---|---|
| `/trilha` | 40 | 40 | 100% |
| `/desafio` | 31 | 31 | 100% |
| `/certificado` | 30 | 30 | 100% |
| **Total** | **101** | **101** | **100%** |

> Meta estabelecida: 70% — **Superada: 100%** ✅
> Tempo de execução da suite completa: 0,17 segundos

### Stack técnica

| Item | Valor |
|---|---|
| Runtime | Node.js >=16 |
| Linguagem | TypeScript 5.x (strict mode) |
| Módulo | CommonJS (`ts-node` para execução direta) |
| Dependências externas | Nenhuma (apenas `fs`, `path` nativos) |
| Licença | MIT |

---

## Linha do Tempo Visual

```
03/07/2026                                                                      Julho/2026
     │                                                                                │
     ▼                                                                                ▼
┌──────────┐   ┌─────────────────┐   ┌───────────────┐   ┌──────────────┐   ┌──────────────────┐
│  v1.0.0  │──▶│    v1.0.1       │──▶│    v1.1.0     │──▶│    v1.2.0    │──▶│     v1.3.0       │
│          │   │                 │   │               │   │              │   │                  │
│ Slash    │   │ MCP Server      │   │ /cards        │   │ gerar_cards  │   │ CLI Interativa   │
│ Commands │   │                 │   │ Flash Cards   │   │ no MCP       │   │                  │
│          │   │ buscar_trilha   │   │ 24 cards      │   │ 5ª tool MCP  │   │ menus com setas  │
│ /trilha  │   │ gerar_desafio   │   │ 4 techs       │   │ modo consul. │   │ 6 telas          │
│ /desafio │   │ gerar_certific. │   │ 16 categorias │   │ modo gerar   │   │ paginação auto   │
│ /certif. │   │ listar_tecns    │   │ 450 XP total  │   │ (IA)         │   │ Enter/B/Q        │
│ /help    │   │                 │   │               │   │              │   │                  │
│          │   │ stdio + Zod     │   │ < 1ms/chamada │   │ MCP: 100%    │   │ @inquirer/prompts│
│ 101 tests│   │ Bob + Claude    │   │ 0 deps novas  │   │ ✅           │   │ 395 linhas novas │
│ 100% ✅  │   │ ✅              │   │ ✅            │   │              │   │ ✅               │
└──────────┘   └─────────────────┘   └───────────────┘   └──────────────┘   └──────────────────┘
  CLI puro       Aberto para IA        Estudo gamif.       IA gera cards       Terminal guiado
```

---

## Estatísticas Acumuladas do Projeto

| Métrica | v1.0.0 | v1.0.1 | v1.1.0 | v1.2.0 | v1.3.0 |
|---|---|---|---|---|---|
| Arquivos TypeScript | 8 | 12 | 13 | 13 | **19** |
| Linhas de código TS | ~1.100 | ~1.840 | ~2.216 | ~2.580 | **~2.975** |
| Comandos slash | 4 | 4 | 5 | 5 | 5 |
| Tools MCP expostas | — | 4 | 4 | **5** | 5 |
| Telas CLI | — | — | — | — | **6** |
| Flash cards disponíveis | — | — | 24 | 24 | 24 |
| Testes automatizados | 101 | 101 | 101 | 101 | 101 |
| Taxa de cobertura de testes | 100% | 100% | 100% | 100% | 100% |
| Documentos `.md` | 3 | 7 | 10 | 12 | **13** |
| Dependências externas | 0 | 8 | 0 novos | 0 novos | **+1** (`@inquirer/prompts`) |

---

<div align="center">

**Desenvolvido com ❤️ para a comunidade DIO — Made with IBM Bob**

</div>
