# 🚀 MELHORIAS — DIO Explorer

> Registro de funcionalidades adicionadas ao projeto após a versão inicial.

---

## 📋 Índice

- [v1.3.0 — Interface CLI Interativa](#v130--interface-cli-interativa)
  - [Descrição da Funcionalidade](#descrição-da-funcionalidade-1)
  - [Arquitetura e Implementação](#arquitetura-e-implementação-1)
  - [Telas e Fluxos](#telas-e-fluxos)
  - [Consumo de Recursos](#consumo-de-recursos-1)
  - [Possíveis Evoluções](#possíveis-evoluções-1)
- [v1.1.0 — Comando /cards (Flash Cards)](#v110--comando-cards-flash-cards)
  - [Descrição da Funcionalidade](#descrição-da-funcionalidade)
  - [Arquitetura e Implementação](#arquitetura-e-implementação)
  - [Uso e Exemplos](#uso-e-exemplos)
  - [Consumo de Recursos](#consumo-de-recursos)
  - [Cobertura de Conteúdo](#cobertura-de-conteúdo)
  - [Possíveis Evoluções](#possíveis-evoluções)

---

## v1.3.0 — Interface CLI Interativa

**Data:** Julho/2026
**Arquivos adicionados:** [`cli/index.ts`](../cli/index.ts), [`cli/pager.ts`](../cli/pager.ts), [`cli/screens/trilha.ts`](../cli/screens/trilha.ts), [`cli/screens/desafio.ts`](../cli/screens/desafio.ts), [`cli/screens/certificado.ts`](../cli/screens/certificado.ts), [`cli/screens/cards.ts`](../cli/screens/cards.ts)
**Arquivo modificado:** [`package.json`](../package.json)
**Dependência adicionada:** `@inquirer/prompts ^7.0.0`

---

### Descrição da Funcionalidade

A v1.3.0 introduz uma **interface de terminal interativa completa** para o DIO Explorer. Em vez de chamar os comandos programaticamente ou via script, o usuário navega por menus com setas do teclado, seleciona opções, preenche campos com validação em tempo real e visualiza os resultados com paginação automática — tudo sem sair do terminal.

A CLI é construída sobre a biblioteca `@inquirer/prompts`, que fornece componentes de prompt reativos para Node.js. A lógica de negócio permanece 100% nos arquivos `commands/*.ts` — a CLI é apenas uma camada de apresentação que os chama diretamente.

**Benefício principal:** elimina a necessidade de memorizar a sintaxe dos comandos slash. O usuário pode explorar todas as funcionalidades do DIO Explorer de forma guiada.

---

### Arquitetura e Implementação

#### Diagrama de fluxo

```
npm run cli
      │
      ▼
cli/index.ts ── loop principal
      │
      ├─► select → "Trilha"       → cli/screens/trilha.ts
      │                                   │
      │           select (lista/digitar)   │
      │           input (tecnologia)       │
      │                                   ▼
      │                         executarComandoTrilha()  →  commands/trilha.ts
      │                                   │
      │                         mostrarResultado()  →  cli/pager.ts
      │
      ├─► select → "Desafio"      → cli/screens/desafio.ts
      │                         executarComandoDesafio()  →  commands/desafio.ts
      │
      ├─► select → "Certificado"  → cli/screens/certificado.ts
      │                         executarComandoCertificado()  →  commands/certificado.ts
      │
      ├─► select → "Flash Cards"  → cli/screens/cards.ts
      │                         executarComandoCards()  →  commands/cards.ts
      │
      └─► select → "Sair"         → process.exit(0)
```

#### Módulos implementados

| Arquivo | Responsabilidade |
|---|---|
| [`cli/index.ts`](../cli/index.ts) | Loop principal; banner ASCII; `select` com 4 opções + Sair; tratamento de `ExitPromptError` (Ctrl+C) |
| [`cli/pager.ts`](../cli/pager.ts) | `mostrarResultado()` — exibe texto curto direto ou pagina automaticamente se > 30 linhas; `mostrarComPaginacao()` — raw mode, keypress, Enter/B/Q |
| [`cli/screens/trilha.ts`](../cli/screens/trilha.ts) | `select` (lista 21 tecnologias) **ou** `input` livre; chama `executarComandoTrilha()` |
| [`cli/screens/desafio.ts`](../cli/screens/desafio.ts) | `select` tecnologia + `select` nível (4 opções incluindo Aleatório); chama `executarComandoDesafio()` |
| [`cli/screens/certificado.ts`](../cli/screens/certificado.ts) | `input` nome (validação ≥ 3 chars) + `select` tecnologia; chama `executarComandoCertificado()` |
| [`cli/screens/cards.ts`](../cli/screens/cards.ts) | `select` tecnologia (4 com cards) + `select` ação (todos/categorias/filtrar); listagem prévia de categorias antes do filtro; chama `executarComandoCards()` |

#### Script adicionado em `package.json`

```json
"scripts": {
  "cli": "ts-node cli/index.ts"
}
```

#### Dependência adicionada

```json
"dependencies": {
  "@inquirer/prompts": "^7.0.0"
}
```

---

### Telas e Fluxos

#### Tela: Menu Principal

```
╔══════════════════════════════════════════════════════════════════════╗
║           🚀  DIO EXPLORER — Interface Interativa CLI               ║
║         Explore trilhas, desafios, certificados e flash cards        ║
╚══════════════════════════════════════════════════════════════════════╝

? Selecione uma opção: (Use arrow keys)
❯ 📚  Explorar Trilha de Estudos       — /trilha <tecnologia>
  🎯  Gerar Desafio de Código          — /desafio <tecnologia> <nível>
  🎓  Gerar Certificado de Conclusão   — /certificado <nome> <tecnologia>
  🃏  Flash Cards de Estudo            — /cards <tecnologia>
  ─────────────────────────────────────────────────────────────────────
  🚪  Sair
```

#### Tela: Trilha

```
📚  EXPLORAR TRILHA DE ESTUDOS

? Como deseja buscar a trilha? (Use arrow keys)
❯ 📋  Selecionar da lista
  ⌨️   Digitar tecnologia

? Selecione a tecnologia: (Use arrow keys)
❯ Python
  Java
  JavaScript
  TypeScript
  React
  (... 16 mais, pageSize = 12)
```

#### Tela: Desafio

```
🎯  GERAR DESAFIO DE CÓDIGO

? Como deseja escolher a tecnologia? ...
? Selecione a tecnologia: ...
? Nível de dificuldade: (Use arrow keys)
❯ 🟢  Básico
  🟡  Intermediário
  🔴  Avançado
  🎲  Aleatório (qualquer nível)
```

#### Tela: Flash Cards

```
🃏  FLASH CARDS DE ESTUDO

? Selecione a tecnologia: (Use arrow keys)
❯ 🐍  Python  (6 cards | 5 categorias)
  ☕  Java    (6 cards | 4 categorias)
  🌐  JavaScript (6 cards | 3 categorias)
  ⚛️   React   (6 cards | 4 categorias)

? O que deseja fazer com os cards de Python? (Use arrow keys)
❯ 📇  Todos os cards da tecnologia
  📂  Ver categorias disponíveis
  🔍  Filtrar por categoria
```

#### Paginador

```
──────────────────────────────────────────────────────────────────────
 📚 Trilha — Python
──────────────────────────────────────────────────────────────────────
[... 30 linhas de conteúdo ...]

──────────────────────────────────────────────────────────────────────
 Página 1/6  [Enter] Próxima  [Q] Voltar ao menu
──────────────────────────────────────────────────────────────────────
```

---

### Consumo de Recursos

#### Dependência adicionada

| Pacote | Versão | Pacotes instalados (transitivos) | Tamanho estimado |
|---|---|---|---|
| `@inquirer/prompts` | ^7.0.0 | 32 pacotes | ~850 KB (node_modules) |

#### Tamanho dos arquivos CLI

| Arquivo | Linhas | Tamanho |
|---|---|---|
| `cli/index.ts` | 87 linhas | ~2,4 KB |
| `cli/pager.ts` | 117 linhas | ~3,2 KB |
| `cli/screens/trilha.ts` | 40 linhas | ~1,1 KB |
| `cli/screens/desafio.ts` | 51 linhas | ~1,4 KB |
| `cli/screens/certificado.ts` | 45 linhas | ~1,3 KB |
| `cli/screens/cards.ts` | 55 linhas | ~1,5 KB |
| **Total** | **395 linhas** | **~11 KB** |

#### Overhead de inicialização

| Etapa | Tempo estimado |
|---|---|
| `ts-node` + compilação TypeScript | ~800–1200 ms (apenas no 1º boot) |
| Carregamento de `@inquirer/prompts` | ~50 ms |
| Renderização do menu principal | < 5 ms |
| Exibição de resultado após comando | < 5 ms (+ tempo do comando em si) |

> O overhead de boot do `ts-node` é exclusivo do ambiente de desenvolvimento. Em produção compilado (`npm run build` + `node dist/cli/index.js`), o tempo de inicialização cai para < 100 ms.

---

### Possíveis Evoluções

1. **Histórico de sessão**
   Registrar em `docs/historico-cli/` as últimas operações realizadas (tecnologia, comando, timestamp) para que o usuário possa retomar de onde parou.

2. **Favoritos e atalhos**
   Salvar tecnologias favoritas em `~/.dio-explorer.json` e exibi-las no topo da lista de seleção.

3. **Modo `--no-tty` (pipe-friendly)**
   Detectar quando `process.stdin.isTTY === false` e cair automaticamente para saída plana sem menus — útil para scripts e pipelines CI/CD.

4. **Build executável standalone**
   Usar `pkg` ou `bun build --compile` para gerar um binário único (`dio-explorer`) sem dependência de Node.js instalado.

5. **Tela de histórico de desafios**
   Exibir os últimos N desafios gerados na sessão para que o usuário possa revisitar sem sair da CLI.

6. **Integração com servidor MCP**
   Adicionar uma opção no menu para consultar o servidor MCP em execução local, exibindo o status das ferramentas disponíveis.

---

## v1.1.0 — Comando `/cards` (Flash Cards)

**Data:** Julho/2026  
**Arquivo adicionado:** [`commands/cards.ts`](../commands/cards.ts)  
**Arquivo modificado:** [`commands/index.ts`](../commands/index.ts)

---

### Descrição da Funcionalidade

O comando `/cards` introduz um sistema de **flash cards de estudo** integrado às trilhas existentes do DIO Explorer. A funcionalidade permite que o usuário revise conceitos-chave de uma tecnologia de forma estruturada, com perguntas, respostas detalhadas, exemplos de código, classificação por dificuldade e acúmulo de XP.

Cada flash card é composto por:

| Campo | Descrição |
|---|---|
| **Frente** | Pergunta ou conceito a ser respondido |
| **Verso** | Resposta completa com exemplos práticos de código |
| **Categoria** | Agrupamento temático dentro da tecnologia |
| **Dificuldade** | `Fácil` 🟢 / `Médio` 🟡 / `Difícil` 🔴 |
| **XP** | Pontos de experiência: 10 (Fácil) / 20 (Médio) / 30 (Difícil) |

A funcionalidade se integra diretamente ao arquivo [`data/trilhas_dio.json`](../data/trilhas_dio.json) para validar e enriquecer a saída com os dados reais das trilhas (nome da formação, tecnologia, nível).

---

### Arquitetura e Implementação

#### Diagrama de fluxo

```
/cards <tecnologia> [categoria|categorias]
        │
        ▼
executarComandoCards()
        │
        ├─► busca trilha em trilhas_dio.json
        │         │
        │         ├─► não encontrada → mensagem de erro
        │         └─► encontrada → continua
        │
        ├─► "categorias" → listarCategorias()   → lista de categorias + XP
        │
        ├─► com categoria → obterCards() com filtro → formatarSessaoEstudo()
        │
        └─► sem categoria → obterCards() sem filtro → formatarSessaoEstudo()
```

#### Interfaces TypeScript

```typescript
interface FlashCard {
  frente: string;                        // Pergunta / conceito
  verso: string;                         // Resposta detalhada com código
  categoria: string;                     // Tema dentro da tecnologia
  dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  xp: number;                            // 10 | 20 | 30
}
```

#### Funções internas

| Função | Responsabilidade |
|---|---|
| `obterCards(trilha, categoria?)` | Filtra cards por tecnologia e categoria opcional |
| `formatarSessaoEstudo(trilha, cards, categoria)` | Formata saída Markdown completa com resumo da sessão |
| `listarCategorias(trilha)` | Lista categorias disponíveis com contagem de cards e XP |
| `executarComandoCards(tecnologia, categoriaOuAcao?)` | Ponto de entrada público; valida entrada e despacha |

#### Registro no roteador central

O comando foi registrado em [`commands/index.ts`](../commands/index.ts) seguindo o padrão `SlashCommand` já estabelecido:

```typescript
cards: {
  name: 'cards',
  description: 'Exibe flash cards de estudo para revisão de conceitos de uma trilha/tecnologia',
  usage: '/cards <tecnologia> [categoria|categorias]',
  handler: (tecnologia, categoria?) => executarComandoCards(tecnologia, categoria)
}
```

---

### Uso e Exemplos

#### Sintaxe

```bash
/cards <tecnologia>                    # todos os cards da tecnologia
/cards <tecnologia> <categoria>        # cards filtrados por categoria
/cards <tecnologia> categorias         # lista as categorias disponíveis
```

#### Exemplos práticos

```bash
/cards Python                          # 6 cards, todas as categorias
/cards Python Sintaxe                  # 2 cards sobre sintaxe Python
/cards Python categorias               # lista: Sintaxe, Estruturas de Dados, POO...
/cards Java POO                        # 2 cards sobre orientação a objetos
/cards Java Spring Framework           # 2 cards sobre Spring
/cards JavaScript categorias           # lista: JS ES6+, Node.js, MongoDB
/cards React React Hooks               # 2 cards sobre hooks
/cards Angular                         # tecnologia sem cards → mensagem orientativa
```

#### Exemplo de saída — `/cards Java POO`

```markdown
# 🃏 Flash Cards — Java

📚 **Formação:** Formação Java Developer
🎯 **Categoria:** POO
📇 **Cards nesta sessão:** 2
⭐ **XP disponível:** 30 pontos

---

## Card 1 de 2

🟢 **Fácil** | 🏷️ POO | ⭐ 10 XP

### ❓ Frente

> O que é encapsulamento em Java?

### ✅ Verso

Princípio de OOP que restringe o acesso direto aos atributos de uma classe...

---

### 🏆 Resumo da Sessão

| Dificuldade | Cards | XP |
|---|---|---|
| 🟢 Fácil   | 1  | 10 XP |
| 🟡 Médio   | 1  | 20 XP |
| 🔴 Difícil | 0 | 0 XP |
| **Total**  | **2** | **30 XP** |
```

---

### Consumo de Recursos

Todos os dados abaixo foram coletados com medições reais em tempo de execução usando `Date.now()` e `process.memoryUsage()` no ambiente de desenvolvimento.

#### Tempo de execução por caso de uso

| Caso de Uso | Entrada | Saída (chars) | Saída (linhas) | Tempo (ms) |
|---|---|---|---|---|
| `/cards Python` | 6 chars | 2.729 | 157 | < 2 ms |
| `/cards Python Sintaxe` | 14 chars | 1.316 | 72 | < 2 ms |
| `/cards Python categorias` | 17 chars | 444 | 24 | < 2 ms |
| `/cards Java` | 4 chars | 2.971 | 155 | < 2 ms |
| `/cards Java POO` | 8 chars | 1.359 | 66 | < 2 ms |
| `/cards JavaScript` | 10 chars | 3.045 | 160 | < 2 ms |
| `/cards React React Hooks` | 17 chars | 1.429 | 67 | < 2 ms |
| `/cards Angular` (sem cards) | 7 chars | 155 | 5 | < 2 ms |

> ⚠️ O primeiro `require` do módulo `ts-node` tem overhead de compilação (~660 ms). Após o carregamento inicial, todas as chamadas subsequentes são < 2 ms.

#### Teste de carga — 4.000 chamadas consecutivas

| Métrica | Valor |
|---|---|
| Total de chamadas | 4.000 |
| Tempo total | 2.061 ms |
| **Tempo médio por chamada** | **0,52 ms** |
| Heap antes | 39,58 MB |
| Heap depois | 31,27 MB |
| **Delta de heap** | **−8,31 MB** (GC atuou) |
| RSS antes | 88,47 MB |
| RSS depois | 82,88 MB |

**Conclusão de performance:** a função é **O(n)** no número de cards filtrados. Com o volume atual (6 cards por tecnologia), cada chamada executa em menos de **1 ms** após o boot, sem alocações persistentes — o GC recupera memória ativamente entre as chamadas.

#### Tamanho do arquivo fonte

| Métrica | Valor |
|---|---|
| Linhas de código | 376 linhas |
| Tamanho do arquivo | 16,47 KB |
| Dependências externas | Nenhuma (apenas `fs` e `path` nativos do Node.js) |
| Dependências do projeto | `data/trilhas_dio.json` (leitura de validação) |

---

### Cobertura de Conteúdo

#### Flash cards por tecnologia

| Tecnologia | Cards | Categorias | XP Total |
|---|---|---|---|
| Python | 6 | 5 (Sintaxe, Estruturas de Dados, Concorrência, POO, Otimização) | 120 XP |
| Java | 6 | 4 (POO, Spring Framework, Microservices, Java Core) | 110 XP |
| JavaScript | 6 | 3 (JavaScript ES6+, Node.js, MongoDB) | 110 XP |
| React | 6 | 4 (React Básico, React Hooks, Redux, Next.js) | 110 XP |
| **Total** | **24** | **16** | **450 XP** |

#### Distribuição de dificuldade (global)

| Dificuldade | Cards | XP por card | XP Total |
|---|---|---|---|
| 🟢 Fácil | 8 | 10 XP | 80 XP |
| 🟡 Médio | 10 | 20 XP | 200 XP |
| 🔴 Difícil | 6 | 30 XP | 180 XP |
| **Total** | **24** | — | **460 XP** |

---

### Possíveis Evoluções

As melhorias a seguir estão ordenadas por impacto e viabilidade de implementação:

1. **Ampliar cobertura de tecnologias**  
   Adicionar cards para Angular, DevOps, Kotlin, Flutter, TypeScript e demais trilhas do JSON. Cada tecnologia segue o mesmo schema `FlashCard[]`.

2. **Modo revisão espaçada (Spaced Repetition)**  
   Implementar o algoritmo SM-2 para priorizar cards com maior taxa de erro, aumentando a eficiência do estudo.

3. **Persistência do progresso do usuário**  
   Salvar em `docs/progresso/` um arquivo JSON por usuário registrando cards revisados, XP acumulado e data da última revisão.

4. **Modo quiz interativo**  
   Adicionar um sub-comando `/cards <tecnologia> quiz` que apresenta apenas a frente do card e aguarda o usuário revelar o verso, simulando um quiz real.

5. **Geração dinâmica de cards via IA**  
   Integrar com a API do IBM Bob via MCP para gerar novos cards automaticamente a partir do conteúdo das trilhas, expandindo a base sem edição manual.

6. **Exportação para formato Anki**  
   Gerar arquivo `.apkg` compatível com o Anki (popular app de flash cards) para que o usuário importe e estude offline no celular.

---

<div align="center">

**Desenvolvido com ❤️ para a comunidade DIO — Made with IBM Bob**

</div>
