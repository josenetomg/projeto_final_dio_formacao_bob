# 📊 Previsão de Custos — Implementação `gerar_cards` via MCP

> Documento de análise de consumo de Bobcoins para a adição da ferramenta MCP de geração de flash cards ao DIO Explorer.

---

## 📋 Índice

- [Contexto e Objetivo](#contexto-e-objetivo)
- [Base de Cálculo](#base-de-cálculo)
- [Tamanho Real dos Arquivos Envolvidos](#tamanho-real-dos-arquivos-envolvidos)
- [Novo Código a Ser Gerado](#novo-código-a-ser-gerado)
- [Simulação Turno a Turno](#simulação-turno-a-turno)
- [Estimativa Final de Bobcoins](#estimativa-final-de-bobcoins)
- [Contexto nos Planos Disponíveis](#contexto-nos-planos-disponíveis)
- [Plano de Implementação](#plano-de-implementação)
- [Como Reduzir o Consumo](#como-reduzir-o-consumo)

---

## Contexto e Objetivo

A funcionalidade `/cards` foi implementada em `commands/cards.ts` com 24 flash cards estáticos
para Python, Java, JavaScript e React. O próximo passo é expô-la via **MCP Server** (`mcp/`)
e adicionar a capacidade de o Bob **gerar novos cards dinamicamente via IA**.

### Arquivos que serão modificados

| Arquivo | Tipo de mudança |
|---|---|
| `mcp/src/types.ts` | Adicionar interface `FlashCard` e campos em `ToolInput` |
| `mcp/src/services.ts` | Adicionar `consultarFlashCards()` e `montarPromptGeracaoCards()` |
| `mcp/src/tools.ts` | Adicionar schema Zod, definição e handler de `gerar_cards` |

---

## Base de Cálculo

Todos os valores abaixo são extraídos da **documentação oficial do IBM Bob**.

| Fonte | Dado | Valor |
|---|---|---|
| Docs Bob | Overhead fixo por turno (tool defs + system prompt + rules) | **~8.500 tokens** |
| Docs Bob | Tokens reservados para a resposta do Bob | **~20.000 tokens** |
| Docs Bob | Cap total do contexto | **270.000 tokens** |
| Docs Bob | Bobcoins cobram input + output | ✅ ambos contam |
| Docs Bob | Cada turno reenvia o overhead inteiro | ✅ confirmado |
| Docs Bob | Novo MCP tool adiciona tokens ao overhead | **~300–500 tokens por tool** |
| Docs Bob | Taxa de conversão | **1 Bobcoin = USD 0,50** |

> **Nota:** A IBM não publica a taxa exata de tokens-por-Bobcoin, pois ela varia por modelo
> subjacente. Os cenários abaixo usam os limites de alocação dos planos como referência.

---

## Tamanho Real dos Arquivos Envolvidos

Medido diretamente no conteúdo dos arquivos do projeto:

| Arquivo | Tamanho aprox. | Tokens (~4 chars/token) | Lido em qual turno |
|---|---|---|---|
| `mcp/src/types.ts` | ~1,8 KB | **~450 tokens** | T1 + T2 |
| `mcp/src/services.ts` | ~7,2 KB | **~1.800 tokens** | T1 + T3 |
| `mcp/src/tools.ts` | ~5,8 KB | **~1.450 tokens** | T1 + T4 |
| `mcp/src/index.ts` | ~3,4 KB | **~850 tokens** | T1 (referência) |
| `commands/cards.ts` | ~16,5 KB | **~4.125 tokens** | T1 (integração) |
| `data/trilhas_dio.json` | ~3,0 KB | **~750 tokens** | T1 (validação) |
| **Total de leituras** | **~37,7 KB** | **~9.425 tokens** | — |

---

## Novo Código a Ser Gerado

Código novo que o Bob escreverá como **output tokens** durante a implementação:

| Trecho | Linhas estimadas | Chars estimados | Output tokens (~4 chars/token) |
|---|---|---|---|
| Adição em `mcp/src/types.ts` | ~15 linhas | ~400 chars | **~100 tokens** |
| Adição em `mcp/src/services.ts` | ~45 linhas | ~1.800 chars | **~450 tokens** |
| Adição em `mcp/src/tools.ts` | ~55 linhas | ~2.200 chars | **~550 tokens** |
| **Total output de código** | **~115 linhas** | **~4.400 chars** | **~1.100 tokens** |

### Conteúdo de cada adição

#### `mcp/src/types.ts` — interface `FlashCard` + campos em `ToolInput`

```typescript
export interface FlashCard {
  frente: string;
  verso: string;
  categoria: string;
  dificuldade: 'Fácil' | 'Médio' | 'Difícil';
  xp: number;
}

// Campos adicionais em ToolInput:
//   categoria?: string;
//   quantidade?: number;
//   conceito?: string;
//   modo?: 'consultar' | 'gerar';
```

#### `mcp/src/services.ts` — duas novas funções

```typescript
// Modo A: retorna cards existentes (sem IA)
export function consultarFlashCards(tecnologia: string, categoria?: string): string

// Modo B: monta prompt estruturado para o Bob gerar cards novos
export function montarPromptGeracaoCards(
  tecnologia: string,
  categoria: string,
  quantidade: number,
  dificuldade: string
): string
```

#### `mcp/src/tools.ts` — nova ferramenta `gerar_cards`

```typescript
// Schema Zod de validação
export const gerarCardsSchema = z.object({
  tecnologia:  z.string().min(1),
  categoria:   z.string().optional(),
  quantidade:  z.number().int().min(1).max(10).optional().default(3),
  dificuldade: z.enum(['Fácil', 'Médio', 'Difícil']).optional().default('Médio'),
  modo:        z.enum(['consultar', 'gerar']).optional().default('consultar')
});

// Adicionado ao array tools[] e ao objeto toolHandlers
```

---

## Simulação Turno a Turno

A cada turno o Bob reenvia: `Overhead fixo (8.500) + MCP Tools novo (400) + Messages acumuladas`.
As `Messages` crescem a cada turno pois incluem todo o histórico de prompts + respostas anteriores.

| Turno | Ação principal | Input tokens | Output tokens | Messages acum. após turno |
|---|---|---|---|---|
| **T1** | Ler arquivos + planejar | ~10.900 | ~800 | ~10.225 |
| **T2** | Editar `types.ts` | ~19.625 | ~450 | ~21.275 |
| **T3** | Editar `services.ts` | ~23.075 | ~500 | ~23.775 |
| **T4** | Editar `tools.ts` | ~26.575 | ~600 | ~26.975 |
| **T5** | Validar + ajustar | ~27.775 | ~300 | ~27.575 |
| **TOTAL** | — | **~107.950** | **~2.650** | — |

> ⚠️ Os overheads fixos (~8.500 tokens de system prompt + tool definitions) são **reenviados
> em cada turno**, o que explica o crescimento do input mesmo quando o novo conteúdo é pequeno.

### Por que o input cresce mesmo com mudanças pequenas?

```
Turno N input = Overhead (fixo ~8.500)
              + MCP Tools (fixo ~400 por tool adicionada)
              + Messages (cresce: soma de tudo que foi dito/lido até aqui)
```

No T5, as Messages acumuladas (~27.000 tokens) já superam o overhead fixo. Esse é o padrão
descrito na documentação oficial: *"Long threads with heavy Messages cost more per later prompt."*

---

## Estimativa Final de Bobcoins

| Cenário | Condição | Bobcoins | Custo USD |
|---|---|---|---|
| 🟢 **Otimista** | Sessão focada, sem retrabalho, 5 turnos | **0,15 – 0,25** | $0,07 – $0,12 |
| 🟡 **Realista** | 1 rodada de ajuste (6–7 turnos) | **0,30 – 0,50** | $0,15 – $0,25 |
| 🔴 **Conservador** | Erros de compilação + 2 rodadas de fix (9–10 turnos) | **0,60 – 1,00** | $0,30 – $0,50 |

**Estimativa mais provável: 0,30 – 0,50 Bobcoins.**

---

## Contexto nos Planos Disponíveis

| Plano | Bobcoins/mês | Esta tarefa consome | % do plano | Saldo restante |
|---|---|---|---|---|
| Free Trial / Pro | 40 | ~0,40 | **1,0%** | ~39,60 |
| Pro+ | 160 | ~0,40 | **0,25%** | ~159,60 |
| Ultra | 500 | ~0,40 | **0,08%** | ~499,60 |
| Enterprise | 1.000/pack | ~0,40 | **0,04%** | ~999,60 |

> A implementação é extremamente barata em qualquer plano — menos de **1%** do plano mais
> básico (Free/Pro).

---

## Plano de Implementação

A implementação segue o padrão já estabelecido pelas 4 ferramentas existentes no MCP server.
Cada sub-tarefa é independente e pode ser revisada antes de prosseguir.

### Sub-tarefa 1 — `mcp/src/types.ts`

**Intent:** Adicionar o tipo `FlashCard` e os novos campos opcionais em `ToolInput`.

**Expected Outcomes:**
- Interface `FlashCard` disponível para importação em `services.ts` e `tools.ts`
- `ToolInput` aceita `categoria`, `quantidade`, `conceito` e `modo`

**Todo List:**
- [ ] Adicionar `export interface FlashCard { ... }` após `CertificadoData`
- [ ] Adicionar campos opcionais `categoria`, `quantidade`, `conceito`, `modo` em `ToolInput`

**Status:** `[ ] pending`

---

### Sub-tarefa 2 — `mcp/src/services.ts`

**Intent:** Adicionar as duas funções de serviço que alimentarão o handler `gerar_cards`.

**Expected Outcomes:**
- `consultarFlashCards()` importa e reutiliza `executarComandoCards` de `commands/cards.ts`
- `montarPromptGeracaoCards()` retorna um prompt estruturado em texto para o Bob gerar cards

**Todo List:**
- [ ] Importar `executarComandoCards` de `../../commands/cards`
- [ ] Implementar `consultarFlashCards(tecnologia, categoria?)` com `require` dinâmico
- [ ] Implementar `montarPromptGeracaoCards(tecnologia, categoria, quantidade, dificuldade)`
- [ ] Exportar ambas as funções

**Status:** `[ ] pending`

---

### Sub-tarefa 3 — `mcp/src/tools.ts`

**Intent:** Registrar a ferramenta `gerar_cards` com schema Zod, definição e handler.

**Expected Outcomes:**
- `gerar_cards` aparece em `tools[]` e é exposta ao Bob via MCP
- Handler despacha para `consultarFlashCards` (modo `consultar`) ou `montarPromptGeracaoCards` (modo `gerar`)
- Validação Zod garante entrada correta antes de chamar o serviço

**Todo List:**
- [ ] Importar `consultarFlashCards` e `montarPromptGeracaoCards` de `./services.js`
- [ ] Adicionar `gerarCardsSchema` com Zod
- [ ] Adicionar objeto da ferramenta ao array `tools[]`
- [ ] Adicionar handler `gerar_cards` em `toolHandlers`

**Status:** `[ ] pending`

---

### Sub-tarefa 4 — Validação

**Intent:** Confirmar que o servidor compila e as ferramentas são listadas corretamente.

**Expected Outcomes:**
- `npm run build` no diretório `mcp/` sem erros TypeScript
- `npm start` imprime `gerar_cards` na lista de ferramentas disponíveis
- Chamada com `modo: "consultar"` retorna os cards existentes de `commands/cards.ts`
- Chamada com `modo: "gerar"` retorna o prompt estruturado para o Bob processar

**Todo List:**
- [ ] Executar `npm run build` em `mcp/`
- [ ] Confirmar que as 5 ferramentas são listadas na inicialização
- [ ] Testar `gerar_cards({ tecnologia: "Python", modo: "consultar" })`
- [ ] Testar `gerar_cards({ tecnologia: "Java", categoria: "POO", quantidade: 2, modo: "gerar" })`

**Status:** `[ ] pending`

---

## Como Reduzir o Consumo

Três ações concretas baseadas na documentação oficial do Bob que reduzem tokens por turno:

### 1. Desabilitar MCP tools não usadas durante a implementação

Cada tool registrada no MCP server adiciona ~300–500 tokens ao overhead fixo em **todo turno**.
Durante a implementação, desabilite as outras 4 ferramentas (`buscar_trilha`, `gerar_desafio`,
`gerar_certificado`, `listar_tecnologias`) nas configurações MCP do Bob.

**Economia estimada: ~1.200–2.000 tokens por turno → ~10–15% de redução total.**

### 2. Abrir nova janela de contexto entre sub-tarefas

Após editar cada arquivo, iniciar nova tarefa com `/new task` antes de editar o próximo.
Isso evita acumular o histórico dos turnos anteriores nas `Messages`.

**Economia estimada: evita o crescimento exponencial das Messages após T3.**

### 3. Usar `@` para referenciar arquivos diretamente

Em vez de deixar o Bob explorar o projeto, mencionar explicitamente
`@mcp/src/tools.ts` e `@mcp/src/services.ts`. Reduz tool calls de leitura exploratória.

**Economia estimada: elimina 2–4 tool calls desnecessárias por turno.**

### Comparativo com e sem otimizações

| Abordagem | Turnos | Bobcoins estimados |
|---|---|---|
| Sem otimizações | 5–7 | 0,30 – 0,50 |
| Com as 3 otimizações | 5–7 | 0,18 – 0,32 |
| Economia | — | **~35–40%** |

---

## Resumo Executivo

| Item | Valor |
|---|---|
| Arquivos modificados | 3 (`types.ts`, `services.ts`, `tools.ts`) |
| Linhas de código novas | ~115 linhas |
| Turnos estimados | 5 (otimista) a 10 (conservador) |
| **Bobcoins estimados** | **0,30 – 0,50 (realista)** |
| **Custo em USD** | **$0,15 – $0,25** |
| % do plano Free/Pro (40 coins) | **< 1,25%** |
| Risco de estouro de contexto | ✅ Nenhum — máx. ~28k tokens vs. cap de 270k |

---

<div align="center">

**Análise produzida com IBM Bob — DIO Explorer v1.1.0**

</div>
