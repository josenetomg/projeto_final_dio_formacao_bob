# 🔒 SECURITY — DIO Explorer

> Auditoria de segurança do projeto, classificação de riscos e recomendações de mitigação.  
> Gerada em: Julho/2026 | Ferramentas: análise estática manual + `npm audit`

---

## 📋 Índice

- [Resumo Executivo](#resumo-executivo)
- [Resultados do npm audit](#resultados-do-npm-audit)
- [Achados por Categoria](#achados-por-categoria)
  - [SEV-01 — Path Traversal no comando /certificado](#sev-01--path-traversal-no-comando-certificado)
  - [SEV-02 — Vulnerabilidade CVE no MCP SDK (DNS Rebinding)](#sev-02--vulnerabilidade-cve-no-mcp-sdk-dns-rebinding)
  - [SEV-03 — Injeção de conteúdo no certificado (Markdown Injection)](#sev-03--injeção-de-conteúdo-no-certificado-markdown-injection)
  - [SEV-04 — Dependências instaladas sem lock file versionado](#sev-04--dependências-instaladas-sem-lock-file-versionado)
  - [SEV-05 — Ausência de limite de tamanho de entrada](#sev-05--ausência-de-limite-de-tamanho-de-entrada)
  - [SEV-06 — Código de verificação de certificado previsível](#sev-06--código-de-verificação-de-certificado-previsível)
  - [SEV-07 — Dependências de produção não usadas no mcp/](#sev-07--dependências-de-produção-não-usadas-no-mcp)
  - [SEV-08 — Mensagens de erro expõem stack traces internos](#sev-08--mensagens-de-erro-expõem-stack-traces-internos)
  - [SEV-09 — dist/ e source maps versionados no repositório](#sev-09--dist-e-source-maps-versionados-no-repositório)
  - [SEV-10 — Ausência de validação do JSON de dados em tempo de execução](#sev-10--ausência-de-validação-do-json-de-dados-em-tempo-de-execução)
- [Matriz de Risco](#matriz-de-risco)
- [Plano de Correção Priorizado](#plano-de-correção-priorizado)

---

## Resumo Executivo

| Severidade | Quantidade |
|---|---|
| 🔴 Alta | 2 |
| 🟠 Média | 4 |
| 🟡 Baixa | 4 |
| **Total** | **10** |

O projeto não tem vulnerabilidades críticas, mas apresenta **dois achados de alta severidade** que devem ser corrigidos antes de qualquer implantação em ambiente compartilhado ou exposto à internet:

1. **Path Traversal** no nome de arquivo do certificado — entrada do usuário usada diretamente como parte do caminho de escrita em disco sem sanitização.
2. **CVE real no `@modelcontextprotocol/sdk ^0.5.0`** — versão vulnerável a DNS Rebinding (GHSA-w48q-cv73-mx4w), confirmada pelo `npm audit`.

---

## Resultados do npm audit

### Raiz do projeto (`dio_explorer/`)

```
npm audit
found 0 vulnerabilities
53 packages auditados
```

✅ Nenhuma vulnerabilidade conhecida.

### Subprojeto MCP (`mcp/`)

```
npm audit
found 1 high severity vulnerability
126 packages auditados
```

```json
{
  "name": "@modelcontextprotocol/sdk",
  "severity": "high",
  "title": "MCP TypeScript SDK does not enable DNS rebinding protection by default",
  "url": "https://github.com/advisories/GHSA-w48q-cv73-mx4w",
  "cwe": ["CWE-350", "CWE-1188"],
  "range": "<1.24.0",
  "fixAvailable": { "version": "1.30.0", "isSemVerMajor": true }
}
```

---

## Achados por Categoria

---

### SEV-01 — Path Traversal no comando `/certificado`

| Campo | Valor |
|---|---|
| **Severidade** | 🔴 Alta |
| **Arquivo** | [`commands/certificado.ts`](../commands/certificado.ts) linha 173 e [`mcp/src/services.ts`](../mcp/src/services.ts) linha 267 |
| **CWE** | CWE-22 (Path Traversal) |

#### Descrição

O nome do arquivo de certificado é construído usando diretamente a entrada do usuário (`nomeUsuario`) sem nenhuma sanitização além de substituir espaços por `_`:

```typescript
// commands/certificado.ts — linha 173
const nomeArquivo = `certificado_${nomeUsuario.replace(/\s+/g, '_')}_${trilhaEncontrada.tecnologia}_${Date.now()}.md`;
const caminhoArquivo = path.join(certDir, nomeArquivo);
fs.writeFileSync(caminhoArquivo, certificado, 'utf-8');
```

Um nome de usuário como `../../etc/passwd` ou `../commands/index` resultaria em `nomeArquivo = "certificado_../../etc/passwd_Python_....md"`. Embora `path.join` normalize sequências `..`, um atacante que controle tanto `nomeUsuario` quanto `tecnologia` pode criar arquivos fora de `docs/certificados-emitidos/`.

#### Prova de conceito

```typescript
executarComandoCertificado('../../../malicious', 'Python');
// Arquivo escrito em: docs/malicious_Python_<ts>.md (fora do diretório alvo)
```

#### Correção recomendada

```typescript
// Sanitizar: manter apenas caracteres alfanuméricos, espaços, hifens e underscores
const nomeSeguro = nomeUsuario
  .replace(/[^a-zA-ZÀ-ÿ0-9 _-]/g, '')
  .replace(/\s+/g, '_')
  .slice(0, 50);                          // limitar comprimento

const nomeArquivo = `certificado_${nomeSeguro}_${trilhaEncontrada.tecnologia}_${Date.now()}.md`;
```

---

### SEV-02 — Vulnerabilidade CVE no MCP SDK (DNS Rebinding)

| Campo | Valor |
|---|---|
| **Severidade** | 🔴 Alta |
| **Arquivo** | [`mcp/package.json`](../mcp/package.json) linha 32 |
| **Advisory** | [GHSA-w48q-cv73-mx4w](https://github.com/advisories/GHSA-w48q-cv73-mx4w) |
| **CWE** | CWE-350 (Insufficient Verification), CWE-1188 (Insecure Default) |

#### Descrição

A versão `^0.5.0` do `@modelcontextprotocol/sdk` possui uma falha conhecida: **não ativa proteção contra DNS Rebinding por padrão**. Um atacante em rede local pode usar DNS rebinding para acessar o servidor MCP como se fosse um host confiável, contornando controles de origem.

A versão segura mínima é `1.24.0`; a versão corrigida mais recente é `1.30.0`.

#### Correção recomendada

```bash
cd mcp
npm install @modelcontextprotocol/sdk@^1.30.0
```

> ⚠️ Esta é uma atualização **major** (`0.x → 1.x`). Pode haver breaking changes na API do SDK. Revise a migração antes de atualizar em produção.

---

### SEV-03 — Injeção de conteúdo no certificado (Markdown Injection)

| Campo | Valor |
|---|---|
| **Severidade** | 🟠 Média |
| **Arquivo** | [`commands/certificado.ts`](../commands/certificado.ts) linhas 103, 109 |
| **CWE** | CWE-79 (XSS via Markdown) / CWE-116 (Encoding) |

#### Descrição

O nome do usuário e a tecnologia são interpolados diretamente no conteúdo do certificado Markdown sem nenhum escape:

```typescript
certificado += `# **${nomeUsuario.toUpperCase()}**\n\n`;   // linha 103
certificado += `## **${trilhaEncontrada.nome}**\n\n`;      // linha 109
```

Se o certificado for renderizado em um ambiente que suporte HTML dentro de Markdown (ex.: GitHub Pages, Notion, VS Code preview), um nome como `"><script>alert(1)</script>` pode executar JavaScript no navegador do leitor.

#### Correção recomendada

```typescript
function sanitizarMarkdown(texto: string): string {
  return texto
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/[`*_~\[\]]/g, (c) => `\\${c}`);
}

certificado += `# **${sanitizarMarkdown(nomeUsuario).toUpperCase()}**\n\n`;
```

---

### SEV-04 — Dependências instaladas sem lock file versionado

| Campo | Valor |
|---|---|
| **Severidade** | 🟠 Média |
| **Arquivo** | [`.gitignore`](../.gitignore) linha 2 |
| **CWE** | CWE-829 (Inclusion of Functionality from Untrusted Control Sphere) |

#### Descrição

O `.gitignore` da raiz exclui `package-lock.json`:

```gitignore
node_modules/
package-lock.json   ← ⚠️ removido do repositório
```

Sem o lock file versionado, `npm install` pode instalar versões diferentes de dependências transitivas em cada ambiente, incluindo versões com novas CVEs ou comportamentos inesperados.

#### Correção recomendada

Remover `package-lock.json` do `.gitignore` e commitar o lock file:

```gitignore
# Remover esta linha:
# package-lock.json
```

---

### SEV-05 — Ausência de limite de tamanho de entrada

| Campo | Valor |
|---|---|
| **Severidade** | 🟠 Média |
| **Arquivos** | [`commands/trilha.ts`](../commands/trilha.ts), [`commands/desafio.ts`](../commands/desafio.ts), [`commands/certificado.ts`](../commands/certificado.ts) |
| **CWE** | CWE-400 (Uncontrolled Resource Consumption) |

#### Descrição

Nenhum dos comandos limita o tamanho das strings de entrada. Uma entrada de vários MB passada como `tecnologia` ou `nomeUsuario` é processada sem restrição, podendo causar:

- Consumo excessivo de memória na construção de strings de resultado
- Nome de arquivo excessivamente longo no sistema de arquivos
- Saídas de vários MB enviadas pelo MCP para o agente

#### Correção recomendada

```typescript
// Em cada comando, ao receber os parâmetros:
const LIMITE_NOME = 100;
const LIMITE_TECNOLOGIA = 60;

if (nomeUsuario.length > LIMITE_NOME) {
  return `❌ Nome muito longo. Máximo: ${LIMITE_NOME} caracteres.`;
}
```

---

### SEV-06 — Código de verificação de certificado previsível

| Campo | Valor |
|---|---|
| **Severidade** | 🟠 Média |
| **Arquivo** | [`commands/certificado.ts`](../commands/certificado.ts) linhas 36–39 |
| **CWE** | CWE-338 (Use of Cryptographically Weak PRNG) |

#### Descrição

O código de verificação do certificado usa `Date.now()` e `Math.random()`:

```typescript
function gerarCodigoCertificado(): string {
  const timestamp = Date.now();              // previsível
  const random = Math.floor(Math.random() * 10000);  // PRNG não criptográfico
  return `DIO-${timestamp}-${random}`;
}
```

`Math.random()` não é criptograficamente seguro. Com apenas 10.000 valores possíveis para o sufixo e timestamp público, o espaço de busca é pequeno o suficiente para ataques de força bruta por colisão.

#### Correção recomendada

```typescript
import { randomBytes } from 'crypto';

function gerarCodigoCertificado(): string {
  const hex = randomBytes(8).toString('hex').toUpperCase();
  return `DIO-${hex}`;  // ex: DIO-3F9A2C1B7E4D0582
}
```

---

### SEV-07 — Dependências de produção não usadas no `mcp/`

| Campo | Valor |
|---|---|
| **Severidade** | 🟡 Baixa |
| **Arquivo** | [`mcp/package.json`](../mcp/package.json) |
| **CWE** | CWE-1395 (Unnecessary Attack Surface) |

#### Descrição

O subprojeto `mcp/` declara dependências de produção que **não são referenciadas em nenhum arquivo-fonte**:

| Pacote | Declarado | Usado em `mcp/src/` |
|---|---|---|
| `express` | ✅ | ❌ |
| `cors` | ✅ | ❌ |
| `helmet` | ✅ | ❌ |
| `jsonwebtoken` | ✅ | ❌ |
| `bcryptjs` | ✅ | ❌ |
| `dotenv` | ✅ | ❌ |

Cada dependência desnecessária é uma superfície de ataque adicional — uma CVE nesses pacotes impactaria o projeto mesmo sem nenhum código que os utilize.

#### Correção recomendada

Mover os pacotes não usados para `devDependencies` ou removê-los até que sejam efetivamente implementados:

```bash
cd mcp
npm uninstall express cors helmet jsonwebtoken bcryptjs dotenv
```

---

### SEV-08 — Mensagens de erro expõem stack traces internos

| Campo | Valor |
|---|---|
| **Severidade** | 🟡 Baixa |
| **Arquivos** | todos os `commands/*.ts` e `mcp/src/services.ts` |
| **CWE** | CWE-209 (Information Exposure Through Error Messages) |

#### Descrição

Todos os blocos `catch` expõem a mensagem do erro diretamente na resposta:

```typescript
} catch (error) {
  return `❌ Erro ao carregar as trilhas: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
}
```

Em produção, `error.message` pode conter caminhos absolutos do sistema de arquivos, nomes de variáveis internas ou mensagens do SO que revelam informações de infraestrutura.

#### Correção recomendada

Registrar o erro em log (para depuração) e retornar mensagem genérica ao usuário:

```typescript
} catch (error) {
  console.error('[trilha] Erro interno:', error);
  return `❌ Erro interno ao processar o comando. Tente novamente.`;
}
```

---

### SEV-09 — `dist/` e source maps versionados no repositório

| Campo | Valor |
|---|---|
| **Severidade** | 🟡 Baixa |
| **Arquivo** | [`.gitignore`](../.gitignore) (ausência de entrada para `dist/` raiz efetiva) |
| **CWE** | CWE-312 (Cleartext Storage of Sensitive Information) |

#### Descrição

O `.gitignore` ignora `dist/` e `*.js.map` para a raiz, mas a pasta `dist/` com source maps (`.js.map`) está presente e versionada no repositório (visível em `git status`). Source maps expõem o código TypeScript original compilado — qualquer pessoa com acesso ao repositório pode reconstruir a lógica interna mesmo sem ter os arquivos `.ts`.

#### Correção recomendada

Garantir que `dist/` nunca entre no repositório. Verificar se as entradas do `.gitignore` estão sendo respeitadas com:

```bash
git rm -r --cached dist/
git commit -m "chore: remover dist/ do controle de versão"
```

---

### SEV-10 — Ausência de validação do JSON de dados em tempo de execução

| Campo | Valor |
|---|---|
| **Severidade** | 🟡 Baixa |
| **Arquivos** | [`commands/trilha.ts`](../commands/trilha.ts) linha 26, [`mcp/src/services.ts`](../mcp/src/services.ts) linha 19 |
| **CWE** | CWE-20 (Improper Input Validation) |

#### Descrição

O arquivo `data/trilhas_dio.json` é lido e parseado com `JSON.parse()` sem validação de schema:

```typescript
const jsonData = fs.readFileSync(dataPath, 'utf-8');
const data: TrilhasData = JSON.parse(jsonData);  // cast sem validação
```

Se o arquivo for corrompido, modificado manualmente ou substituído, campos obrigatórios podem estar ausentes, causando erros de runtime com stack traces expostos ou comportamento inesperado. O TypeScript não garante segurança de tipo em runtime para dados externos.

#### Correção recomendada

Usar Zod (já instalado no `mcp/`) para validar o schema do JSON:

```typescript
import { z } from 'zod';

const TrilhaSchema = z.object({
  id: z.number(),
  nome: z.string(),
  tecnologia: z.string(),
  // ...
});

const TrilhasDataSchema = z.object({ trilhas: z.array(TrilhaSchema) });

const data = TrilhasDataSchema.parse(JSON.parse(jsonData));  // lança se inválido
```

---

## Matriz de Risco

| ID | Achado | Severidade | Probabilidade | Impacto | Corrigível sem breaking change |
|---|---|---|---|---|---|
| SEV-01 | Path Traversal no certificado | 🔴 Alta | Média | Escrita arbitrária de arquivo | ✅ Sim |
| SEV-02 | CVE DNS Rebinding no MCP SDK | 🔴 Alta | Baixa* | Acesso não autorizado ao MCP | ⚠️ Requer major update |
| SEV-03 | Markdown Injection no certificado | 🟠 Média | Baixa | XSS em visualizadores Markdown | ✅ Sim |
| SEV-04 | Lock file fora do repositório | 🟠 Média | Alta | Dependências inconsistentes/vulneráveis | ✅ Sim |
| SEV-05 | Sem limite de tamanho de entrada | 🟠 Média | Média | DoS por consumo de memória | ✅ Sim |
| SEV-06 | PRNG fraco no código de certificado | 🟠 Média | Baixa | Colisão/forjamento de código | ✅ Sim |
| SEV-07 | Dependências não usadas em produção | 🟡 Baixa | Baixa | Superfície de ataque aumentada | ✅ Sim |
| SEV-08 | Stack traces em mensagens de erro | 🟡 Baixa | Alta | Vazamento de informações internas | ✅ Sim |
| SEV-09 | `dist/` e source maps no repositório | 🟡 Baixa | Alta | Exposição do código-fonte compilado | ✅ Sim |
| SEV-10 | JSON de dados sem validação de schema | 🟡 Baixa | Baixa | Erros de runtime / dados corrompidos | ✅ Sim |

> *Probabilidade baixa porque o servidor MCP usa transporte stdio (não HTTP) por padrão — o vetor de DNS Rebinding é relevante apenas se o SDK for configurado com transporte HTTP/SSE.

---

## Plano de Correção Priorizado

### 🔴 Urgente (corrigir antes de qualquer deploy)

| Prioridade | Ação | Esforço |
|---|---|---|
| 1 | **SEV-01** — Sanitizar `nomeUsuario` antes de usar em `path.join` | 15 min |
| 2 | **SEV-02** — Atualizar `@modelcontextprotocol/sdk` para `^1.30.0` | 30 min + teste de regressão |

### 🟠 Curto prazo (sprint atual)

| Prioridade | Ação | Esforço |
|---|---|---|
| 3 | **SEV-04** — Remover `package-lock.json` do `.gitignore` e commitar o lock file | 5 min |
| 4 | **SEV-06** — Trocar `Math.random()` por `crypto.randomBytes()` | 10 min |
| 5 | **SEV-03** — Adicionar função `sanitizarMarkdown()` no certificado | 20 min |
| 6 | **SEV-05** — Adicionar limite de tamanho em cada comando | 30 min |

### 🟡 Médio prazo (próxima versão)

| Prioridade | Ação | Esforço |
|---|---|---|
| 7 | **SEV-07** — Remover ou mover para devDependencies os pacotes não usados no `mcp/` | 10 min |
| 8 | **SEV-08** — Separar logs internos de mensagens de resposta ao usuário | 1 hora |
| 9 | **SEV-09** — Remover `dist/` do repositório com `git rm --cached` | 15 min |
| 10 | **SEV-10** — Adicionar validação Zod ao carregamento de `trilhas_dio.json` | 1 hora |

---

<div align="center">

**Auditoria realizada com ❤️ para a comunidade DIO — Made with IBM Bob**

</div>
