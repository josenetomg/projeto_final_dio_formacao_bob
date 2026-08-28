# 🔒 Plano de Correção de Segurança — DIO Explorer

> **Objetivo:** Corrigir todas as 10 brechas identificadas em `docs/SECURITY.md`, agrupadas por severidade numa única entrega.
> **Escopo:** Modificações cirúrgicas em `commands/` e `mcp/src/`, sem refatorações além do necessário.
> **Custo estimado:** detalhado ao final de cada grupo.

---

## Estado dos achados após investigação de código

| SEV | Status | Observação |
|---|---|---|
| SEV-01 Path Traversal | ⚠️ Aberto | 2 ocorrências: `commands/certificado.ts:173` e `mcp/src/services.ts:267` |
| SEV-02 CVE MCP SDK | ⚠️ Aberto | `mcp/package.json:31` — SDK `^0.5.0` vulnerável (GHSA-w48q-cv73-mx4w) |
| SEV-03 Markdown Injection | ⚠️ Aberto | 8 pontos de interpolação em `certificado.ts` e `services.ts` |
| SEV-04 Lock file fora do git | ✅ Mitigado | `.gitignore:3` já ignora `package-lock.json` — nenhuma ação |
| SEV-05 Sem limite de entrada | ⚠️ Aberto | 4 funções de entrada sem validação de comprimento |
| SEV-06 PRNG fraco | ⚠️ Aberto | 2 ocorrências: `certificado.ts:35-39` e `services.ts:206-208` |
| SEV-07 Dependências não usadas | ⚠️ Aberto | 6 pacotes em `mcp/package.json` sem uso: `express, cors, helmet, dotenv, jsonwebtoken, bcryptjs` |
| SEV-08 Stack trace exposto | ⚠️ Aberto | 10+ blocos `catch` em `commands/` e `mcp/src/` expõem `error.message` |
| SEV-09 `dist/` no repositório | ✅ Mitigado | `.gitignore:7` já ignora `dist/` — nenhuma ação |
| SEV-10 JSON sem validação | ⚠️ Aberto | `mcp/src/services.ts:16-20` — `JSON.parse()` sem schema |

**Achados reais a corrigir: 8 (SEV-04 e SEV-09 eliminados)**

---

## Custo estimado por unidade

| Unidade | Definição |
|---|---|
| **Bobcoin** | 1 turno de conversa com o Bob (leitura + edição + validação de 1 arquivo) |
| **Hora humana** | Tempo de revisão, teste manual e aprovação pelo desenvolvedor |

---

## Grupo 1 — 🔴 Alta Severidade

### Subtarefa 1.1 — SEV-01: Sanitizar nome de arquivo no certificado

**Intent:** Eliminar o Path Traversal impedindo que caracteres especiais (`../`, `..\\`, `<>`, etc.) no `nomeUsuario` sejam usados no caminho de escrita em disco.

**Arquivos afetados:**
- [`commands/certificado.ts`](../commands/certificado.ts) — linha 173
- [`mcp/src/services.ts`](../mcp/src/services.ts) — linha 267

**Resultados esperados:**
- Entrada `../../etc/passwd` resulta em nome de arquivo `certificado_etcpasswd_Python_<ts>.md` (dentro do diretório correto)
- Entrada `<script>alert</script>` resulta em `certificado_scriptalertscript_Python_<ts>.md`
- Testes existentes continuam passando

**Passos:**
1. Em `commands/certificado.ts:173` — substituir `.replace(/\s+/g, '_')` por dois passos: (a) remover todos os caracteres fora de `[a-zA-ZÀ-ÿ0-9 _-]`; (b) substituir espaços por `_`; (c) truncar em 50 chars
2. Em `mcp/src/services.ts:267` — aplicar exatamente o mesmo padrão
3. Executar `npm test` na raiz para confirmar zero regressões

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 2 | 1 turno por arquivo (leitura + diff + validação) |
| Horas humanas | 0,25 h | Revisão visual do diff + teste manual com entrada adversarial |

---

### Subtarefa 1.2 — SEV-02: Atualizar @modelcontextprotocol/sdk

**Intent:** Eliminar a CVE GHSA-w48q-cv73-mx4w atualizando o SDK do MCP para versão ≥ 1.24.0 (recomendado: 1.30.0, conforme `npm audit --fix`).

**Arquivos afetados:**
- [`mcp/package.json`](../mcp/package.json) — linha 31
- `mcp/package-lock.json` (gerado automaticamente)

**Resultados esperados:**
- `npm audit` dentro de `mcp/` retorna 0 vulnerabilidades
- `npm run build` dentro de `mcp/` compila sem erros
- As 5 ferramentas MCP continuam funcionando (breaking changes da API `0.x → 1.x` tratados)

**Passos:**
1. Verificar o CHANGELOG do SDK entre `0.5.0` e `1.30.0` para identificar breaking changes na API usada em `mcp/src/index.ts` (importações do `@modelcontextprotocol/sdk/server/index.js` e `stdio.js`, e os tipos `CallToolRequestSchema`, `ListToolsRequestSchema`, `ErrorCode`, `McpError`)
2. Atualizar `mcp/package.json:31` para `"@modelcontextprotocol/sdk": "^1.30.0"`
3. Executar `npm install` dentro de `mcp/`
4. Corrigir quaisquer erros de compilação TypeScript causados por mudança de API
5. Executar `npm run build` e confirmar sucesso
6. Executar `npm audit` e confirmar 0 vulnerabilidades

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 4 | 1 turno de pesquisa de breaking changes + 1 turno de edição + 1 turno de correção de compilação (se houver) + 1 turno de validação |
| Horas humanas | 1,0 h | Leitura do CHANGELOG do SDK, teste manual das 5 ferramentas, revisão do diff |

---

## Grupo 2 — 🟠 Média Severidade

### Subtarefa 2.1 — SEV-06: Substituir PRNG fraco por crypto.randomBytes

**Intent:** Tornar o código de verificação do certificado criptograficamente imprevisível, eliminando o uso de `Math.random()`.

**Arquivos afetados:**
- [`commands/certificado.ts`](../commands/certificado.ts) — linhas 35–39
- [`mcp/src/services.ts`](../mcp/src/services.ts) — linhas 206–208

**Resultados esperados:**
- Código gerado tem formato `DIO-3F9A2C1B7E4D0582` (16 hex chars = 64 bits de entropia)
- Nenhuma dependência nova adicionada (`crypto` é nativo do Node.js)
- Testes existentes continuam passando (se verificarem o formato, adaptar regex de verificação)

**Passos:**
1. Em `commands/certificado.ts` — adicionar `import { randomBytes } from 'crypto'` e substituir `gerarCodigoCertificado()` para usar `randomBytes(8).toString('hex').toUpperCase()`
2. Em `mcp/src/services.ts` — aplicar mesma substituição inline (sem função separada)
3. Executar `npm test`

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 2 | 1 turno por arquivo |
| Horas humanas | 0,25 h | Revisão do diff |

---

### Subtarefa 2.2 — SEV-03: Escapar entradas no certificado (Markdown Injection)

**Intent:** Prevenir que nome do usuário seja interpretado como HTML/Markdown ao renderizar o certificado em visualizadores que suportem HTML inline.

**Arquivos afetados:**
- [`commands/certificado.ts`](../commands/certificado.ts) — linhas 86, 103, 109, 117 (e correspondentes na saída)
- [`mcp/src/services.ts`](../mcp/src/services.ts) — linhas 220, 237, 243, 251

**Resultados esperados:**
- Entrada `"><img src=x onerror=alert(1)>` renderiza como texto literal no certificado
- Entrada normal `João Silva` permanece sem alteração

**Passos:**
1. Criar função utilitária `sanitizarTexto(s: string): string` que escapa `<`, `>`, `"`, backtick e `|` — adicioná-la no início de `commands/certificado.ts`
2. Aplicar `sanitizarTexto()` nas 4 interpolações de `nomeUsuario` em `commands/certificado.ts`
3. Replicar a mesma função e aplicação em `mcp/src/services.ts`
4. Executar `npm test`

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 2 | 1 turno por arquivo (ambos têm o mesmo padrão) |
| Horas humanas | 0,25 h | Revisão do diff + teste manual com entrada adversarial |

---

### Subtarefa 2.3 — SEV-05: Adicionar limite de tamanho nas entradas

**Intent:** Prevenir consumo excessivo de memória e DoS por entradas anormalmente longas.

**Arquivos afetados:**
- [`commands/certificado.ts`](../commands/certificado.ts) — função `executarComandoCertificado` (linha 46)
- [`commands/trilha.ts`](../commands/trilha.ts) — função `executarComandoTrilha` (linha 21)
- [`commands/desafio.ts`](../commands/desafio.ts) — função `gerarDesafioAleatorio` (linha 181)
- [`commands/cards.ts`](../commands/cards.ts) — função `executarComandoCards`

**Resultados esperados:**
- Entrada de 5.000 caracteres retorna mensagem de erro clara antes de qualquer processamento
- Entradas normais (< 100 chars) continuam funcionando sem alteração
- Testes existentes continuam passando

**Passos:**
1. Definir constantes `LIMITE_NOME = 100` e `LIMITE_TECNOLOGIA = 60`
2. Em cada uma das 4 funções, adicionar verificação de comprimento antes de qualquer lógica — retornar mensagem de erro padronizada se excedido
3. Executar `npm test`

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 2 | 1 turno para os 3 arquivos de commands (padrão idêntico) + 1 turno para cards.ts + validação |
| Horas humanas | 0,25 h | Revisão do diff |

---

## Grupo 3 — 🟡 Baixa Severidade

### Subtarefa 3.1 — SEV-07: Remover dependências não usadas do mcp/

**Intent:** Reduzir a superfície de ataque eliminando 6 pacotes de produção que não têm nenhuma chamada em `mcp/src/`.

**Arquivos afetados:**
- [`mcp/package.json`](../mcp/package.json) — seção `dependencies`
- `mcp/package-lock.json`

**Pacotes a remover de `dependencies`:**
`express`, `cors`, `helmet`, `dotenv`, `jsonwebtoken`, `bcryptjs`

**Nota:** `zod` é usado em `mcp/src/tools.ts` — **manter**.

**Resultados esperados:**
- `mcp/node_modules/` tem 6 pacotes a menos
- `npm run build` no `mcp/` continua funcionando
- Nenhum erro de import em `mcp/src/`

**Passos:**
1. Executar dentro de `mcp/`: `npm uninstall express cors helmet dotenv jsonwebtoken bcryptjs`
2. Confirmar que nenhum arquivo em `mcp/src/` importa qualquer desses pacotes
3. Executar `npm run build` e confirmar sucesso

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 1 | 1 turno (edição do package.json + confirmação de imports + validação) |
| Horas humanas | 0,25 h | Revisão da remoção + grep manual nos imports |

---

### Subtarefa 3.2 — SEV-08: Separar mensagens de erro internas de respostas ao usuário

**Intent:** Evitar que caminhos de arquivo, nomes de variáveis e mensagens do SO vazem para o usuário final através de `error.message`.

**Arquivos afetados (10+ blocos catch):**
- [`commands/trilha.ts`](../commands/trilha.ts) — linha 109
- [`commands/desafio.ts`](../commands/desafio.ts) — linha 267
- [`commands/certificado.ts`](../commands/certificado.ts) — linha 215
- [`commands/cards.ts`](../commands/cards.ts) — linha 371 (aproximada)
- [`commands/index.ts`](../commands/index.ts) — linha 182
- [`mcp/src/services.ts`](../mcp/src/services.ts) — linhas 100, 170, 285, 400
- [`mcp/src/tools.ts`](../mcp/src/tools.ts) — linhas 165, 190, 215, 265, 308
- [`mcp/src/index.ts`](../mcp/src/index.ts) — linha 84

**Resultados esperados:**
- Erros internos são registrados via `console.error()` com stack trace completo
- O usuário recebe mensagem genérica como `❌ Erro interno. Tente novamente.`
- Erros de validação de entrada (que já são explícitos) **não são alterados** — apenas os catch de erros inesperados

**Passos:**
1. Nos arquivos `commands/*.ts` — substituir o conteúdo de cada bloco `catch` por: `console.error('[<módulo>] Erro:', error)` + retornar mensagem genérica
2. Nos arquivos `mcp/src/*.ts` — aplicar o mesmo padrão; para `tools.ts` e `index.ts`, usar `console.error` (que vai para stderr, não para o cliente MCP)
3. Executar `npm test` e confirmar que nenhum teste depende do conteúdo exato de mensagens de erro de exceção

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 3 | 1 turno para `commands/*.ts` + 1 turno para `mcp/src/services.ts` + 1 turno para `mcp/src/tools.ts` e `index.ts` |
| Horas humanas | 0,5 h | Revisão dos diffs + verificar que testes não quebram |

---

### Subtarefa 3.3 — SEV-10: Validar schema do JSON de trilhas em runtime

**Intent:** Garantir falha rápida e segura se `data/trilhas_dio.json` estiver corrompido ou com campos ausentes, em vez de propagar erros obscuros mais tarde.

**Arquivos afetados:**
- [`mcp/src/services.ts`](../mcp/src/services.ts) — função `carregarTrilhas()` linhas 16–20
- [`commands/trilha.ts`](../commands/trilha.ts) — linha 26 (mesma leitura, sem Zod disponível na raiz)

**Resultados esperados:**
- JSON corrompido lança erro claro: `"trilhas_dio.json inválido: campo 'trilhas' ausente ou não é array"`
- JSON válido continua funcionando normalmente
- Para `mcp/src/services.ts`: validação com Zod (já instalado)
- Para `commands/trilha.ts`: validação estrutural mínima sem dependência nova

**Passos:**
1. Em `mcp/src/services.ts` — criar schema Zod minimal para `TrilhaSchema` e `TrilhasDataSchema`; substituir `JSON.parse(jsonData)` por `TrilhasDataSchema.parse(JSON.parse(jsonData))`
2. Em `commands/trilha.ts` (e `desafio.ts`, `certificado.ts`, `cards.ts` que fazem a mesma leitura) — adicionar verificação manual pós-parse: `if (!data?.trilhas || !Array.isArray(data.trilhas)) throw new Error('JSON inválido')`
3. Executar `npm test`

**Custo:**
| Unidade | Qtd | Justificativa |
|---|---|---|
| Bobcoins | 2 | 1 turno para `mcp/src/services.ts` (Zod) + 1 turno para os 4 commands (validação manual) |
| Horas humanas | 0,25 h | Revisão do diff |

---

## Resumo de Custo Total

### Por subtarefa

| Subtarefa | SEV | Bobcoins | Horas humanas |
|---|---|---|---|
| 1.1 — Path Traversal | SEV-01 🔴 | 2 | 0,25 h |
| 1.2 — CVE MCP SDK | SEV-02 🔴 | 4 | 1,00 h |
| 2.1 — PRNG fraco | SEV-06 🟠 | 2 | 0,25 h |
| 2.2 — Markdown Injection | SEV-03 🟠 | 2 | 0,25 h |
| 2.3 — Limite de entrada | SEV-05 🟠 | 2 | 0,25 h |
| 3.1 — Dependências não usadas | SEV-07 🟡 | 1 | 0,25 h |
| 3.2 — Stack traces expostos | SEV-08 🟡 | 3 | 0,50 h |
| 3.3 — JSON sem validação | SEV-10 🟡 | 2 | 0,25 h |
| **TOTAL** | | **18 Bobcoins** | **3,00 h** |

### Resumo consolidado

| Categoria | Bobcoins | Horas humanas |
|---|---|---|
| 🔴 Alta severidade (2 itens) | 6 | 1,25 h |
| 🟠 Média severidade (3 itens) | 6 | 0,75 h |
| 🟡 Baixa severidade (3 itens) | 6 | 1,00 h |
| **Total** | **18 Bobcoins** | **3,00 h** |

> **Nota:** SEV-04 e SEV-09 foram marcados como **mitigados** após inspeção do `.gitignore` — custo zero.

### Sequência recomendada de implementação

```
Subtarefa 1.1 → 1.2 → 2.1 → 2.2 → 2.3 → 3.1 → 3.2 → 3.3
```

Cada subtarefa é independente (arquivos distintos) e pode ser entregue e revisada individualmente.

---

## Status das Subtarefas

- [ ] 1.1 — SEV-01: Path Traversal no certificado
- [x] 1.2 — SEV-02: Atualizar @modelcontextprotocol/sdk ✅ `^0.5.0` → `^1.30.0` — 0 CVEs, build limpo, sem breaking changes
- [ ] 2.1 — SEV-06: Substituir PRNG fraco
- [ ] 2.2 — SEV-03: Markdown Injection no certificado
- [ ] 2.3 — SEV-05: Limite de tamanho de entrada
- [ ] 3.1 — SEV-07: Remover dependências não usadas do mcp/
- [ ] 3.2 — SEV-08: Separar mensagens de erro internas
- [ ] 3.3 — SEV-10: Validar schema do JSON de trilhas

---

*Plano gerado com IBM Bob — Made with ❤️ para a comunidade DIO*
