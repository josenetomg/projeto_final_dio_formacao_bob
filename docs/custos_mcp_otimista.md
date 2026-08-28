# 📊 Previsão Otimista de Custos — Exposição do `/cards` via MCP

> Análise de consumo de Bobcoins para implementar a única ferramenta MCP ainda faltando:
> a exposição do comando `/cards` (flash cards) no servidor MCP do DIO Explorer.

---

## 🗺️ Situação Atual dos Comandos no MCP

| Comando slash | Ferramenta MCP | Status |
|---|---|---|
| `/trilha` | `buscar_trilha` | ✅ **Já exposto** |
| `/desafio` | `gerar_desafio` | ✅ **Já exposto** |
| `/certificado` | `gerar_certificado` | ✅ **Já exposto** |
| `/help` | `listar_tecnologias` | ✅ **Já exposto** |
| `/cards` | `gerar_cards` | ❌ **Falta implementar** |

Há apenas **uma** tarefa de implementação pendente: expor o `/cards` como ferramenta MCP
`gerar_cards`, conforme planejado em [`custos_mcp.md`](custos_mcp.md).

---

## 📐 Base de Cálculo

Valores da documentação oficial do IBM Bob:

| Parâmetro | Valor |
|---|---|
| Overhead fixo por turno | **~8.500 tokens** (system prompt + tool defs + rules) |
| Cada nova tool no MCP adiciona ao overhead | **~400 tokens** |
| Tokens reservados para resposta | **~20.000 tokens** |
| Cap total do contexto | **270.000 tokens** |
| Ambos input e output são cobrados | ✅ |
| Overhead é reenviado integralmente a cada turno | ✅ |
| 1 Bobcoin = USD 0,50 | ✅ |
| Taxa: ~4 caracteres por token (código TypeScript) | ✅ |

---

## 📁 Arquivos Reais Envolvidos na Implementação

Tamanhos medidos diretamente no projeto:

| Arquivo | Bytes (real) | Tokens estimados | Para que serve |
|---|---|---|---|
| `mcp/src/types.ts` | 2.100 bytes | **~525 tokens** | Será editado — novo `FlashCard` + campos `ToolInput` |
| `mcp/src/services.ts` | 9.645 bytes | **~2.411 tokens** | Será editado — novas funções de serviço |
| `mcp/src/tools.ts` | 7.221 bytes | **~1.805 tokens** | Será editado — novo schema + handler |
| `commands/cards.ts` | 12.023 bytes | **~3.006 tokens** | Lido como referência de integração |
| `mcp/src/index.ts` | 4.531 bytes | **~1.133 tokens** | Lido para contexto do servidor |
| **Total de leitura** | **35.520 bytes** | **~8.880 tokens** | — |

### Ferramentas MCP já registradas (overhead fixo atual)

Cada ferramenta existente já ocupa espaço no overhead fixo de toda sessão:

| Tool já registrada | Tokens no overhead |
|---|---|
| `buscar_trilha` | ~400 tokens |
| `gerar_desafio` | ~400 tokens |
| `gerar_certificado` | ~400 tokens |
| `listar_tecnologias` | ~350 tokens |
| `gerar_cards` *(nova)* | +~400 tokens |
| **Total MCP Tools** | **~1.950 tokens** |

---

## ✏️ Novo Código a Ser Escrito (Output Tokens)

| Arquivo | Adição | Linhas | Chars | Output tokens |
|---|---|---|---|---|
| `mcp/src/types.ts` | Interface `FlashCard` + 4 campos em `ToolInput` | ~15 linhas | ~380 chars | **~95 tokens** |
| `mcp/src/services.ts` | `consultarFlashCards()` + `montarPromptGeracaoCards()` | ~45 linhas | ~1.750 chars | **~438 tokens** |
| `mcp/src/tools.ts` | Schema Zod + definição `gerar_cards` + handler | ~55 linhas | ~2.150 chars | **~538 tokens** |
| **Total** | — | **~115 linhas** | **~4.280 chars** | **~1.071 tokens** |

---

## 🔄 Simulação Turno a Turno — Cenário Otimista

No cenário **otimista**: execução direta em Agent mode, mencionando apenas os arquivos
necessários com `@`, sem retrabalho, nova janela de contexto entre sub-tarefas maiores.

### Overhead fixo por turno nesta sessão

```
Overhead base:      8.500 tokens  (system prompt + built-in tools + rules)
MCP Tools (5x):     1.950 tokens  (4 existentes + 1 nova = durante T4 em diante)
─────────────────────────────────
Total overhead:    ~10.450 tokens  (fixo, reenviado em cada turno)
```

### Tabela de turnos

| Turno | Ação | Arquivos tocados | Tokens novos nas Messages | Input total | Output |
|---|---|---|---|---|---|
| **T1** | Ler arquivos de referência + planejar | `cards.ts`, `tools.ts`, `services.ts`, `types.ts`, `index.ts` | +8.880 | ~19.380 | ~600 |
| **T2** | Editar `types.ts` | `types.ts` | +1.095 (leitura + output T1) | ~21.475 | ~95 |
| **T3** | Editar `services.ts` | `services.ts` | +2.849 (leitura + output T2) | ~24.420 | ~438 |
| **T4** | Editar `tools.ts` + verificar integração | `tools.ts`, confirmação | +3.381 (leitura + output T3) | ~28.139 | ~538 |
| **T5** | Confirmar compilação e ajuste final | — | +1.076 (output T4) | ~20.976 | ~200 |
| **TOTAL** | — | — | — | **~114.390** | **~1.871** |

> **T5 começa com Messages menores** porque, no cenário otimista, uma nova janela de contexto
> é aberta antes da validação final — eliminando o acúmulo de T1–T4.

---

## 💰 Estimativa Final — Cenário Otimista

| Métrica | Valor |
|---|---|
| Total de tokens input | **~114.390** |
| Total de tokens output | **~1.871** |
| Total combinado | **~116.261 tokens** |
| % do cap de contexto usado | **~43%** — confortável |
| **Bobcoins estimados** | **0,10 – 0,20 Bobcoins** |
| **Custo em USD** | **$0,05 – $0,10** |

### Por que é "otimista"?

O cenário otimista assume:
- ✅ Nenhum erro de compilação TypeScript
- ✅ Integração com `commands/cards.ts` funciona no primeiro try
- ✅ Nova janela de contexto aberta antes do T5
- ✅ Arquivos mencionados diretamente com `@` — sem exploração desnecessária
- ✅ Sem rondas de revisão do usuário que adicionem turnos extras

---

## 📊 Quadro Completo — Todos os Comandos MCP

Visão geral do custo de toda a cobertura MCP do projeto, incluindo o que já foi feito:

| Tarefa | Arquivos editados | Linhas novas | Bobcoins (otimista) | Status |
|---|---|---|---|---|
| Expor `/trilha` como `buscar_trilha` | `tools.ts`, `services.ts` | ~60 | ~0,12 | ✅ Concluído |
| Expor `/desafio` como `gerar_desafio` | `tools.ts`, `services.ts` | ~55 | ~0,11 | ✅ Concluído |
| Expor `/certificado` como `gerar_certificado` | `tools.ts`, `services.ts` | ~55 | ~0,11 | ✅ Concluído |
| Expor listagem como `listar_tecnologias` | `tools.ts` | ~25 | ~0,05 | ✅ Concluído |
| **Expor `/cards` como `gerar_cards`** | `types.ts`, `services.ts`, `tools.ts` | **~115** | **~0,15** | ❌ Pendente |
| **TOTAL do projeto MCP** | — | **~310 linhas** | **~0,54 Bobcoins** | 80% concluído |

---

## 🗂️ Impacto nos Planos Disponíveis

| Plano | Coins/mês | Custo da tarefa pendente | % consumido | Coins restantes |
|---|---|---|---|---|
| Free Trial / Pro | 40 | ~0,15 | **0,38%** | ~39,85 |
| Pro+ | 160 | ~0,15 | **0,09%** | ~159,85 |
| Ultra | 500 | ~0,15 | **0,03%** | ~499,85 |

---

## ⚡ Dicas para Manter o Cenário Otimista

1. **Abrir nova janela antes do T5 (validação)**
   Após editar os 3 arquivos, use `Start New Task` no Bob para evitar carregar o histórico
   completo de leituras nas Messages da rodada de compilação.

2. **Mencionar arquivos com `@` diretamente**
   ```
   @mcp/src/tools.ts  @mcp/src/services.ts  @mcp/src/types.ts
   ```
   Evita que o Bob explore o projeto por conta própria, gerando tool calls extras.

3. **Desabilitar ferramentas MCP não relacionadas**
   Durante a edição, desabilite `buscar_trilha`, `gerar_desafio`, `gerar_certificado` e
   `listar_tecnologias` nas configurações MCP. Remove ~1.550 tokens do overhead por turno.
   Reabilite depois.

4. **Um arquivo por sub-tarefa**
   Editar `types.ts`, confirmar, depois `services.ts`, confirmar, depois `tools.ts`.
   Torna cada turno focado e minimiza o risco de retrabalho.

---

## ✅ Conclusão

| Item | Valor |
|---|---|
| Único comando MCP pendente | `/cards` → `gerar_cards` |
| Arquivos a editar | 3 (`types.ts`, `services.ts`, `tools.ts`) |
| Linhas novas | ~115 |
| Turnos estimados (otimista) | 5 |
| **Bobcoins (otimista)** | **0,10 – 0,20** |
| **Custo (otimista)** | **$0,05 – $0,10** |
| Risco de estouro de contexto | ✅ Nenhum — pico ~28k tokens vs. cap 270k |
| Cobertura MCP após implementação | **100%** de todos os comandos DIO Explorer |

---

<div align="center">

**Análise produzida com IBM Bob — DIO Explorer v1.1.0**

</div>
