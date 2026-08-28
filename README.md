# 🚀 DIO Explorer - Sistema de Comandos Slash
Desafio:
Desenvolva o Geo-Explorer, um projeto criado com o apoio do IBM Bob para explorar trilhas de aprendizagem de forma interativa. 

Durante o desafio, você vai organizar a estrutura do projeto, criar uma base fictícia de trilhas, desenvolver comandos para consultar conteúdos, gerar desafios e certificados, validar o funcionamento com testes e documentar toda a solução. 

Ao final, você terá um projeto completo no GitHub, demonstrando como um agente de IA pode apoiar o desenvolvimento sem substituir suas decisões, revisões e aprendizados.


Sistema de comandos interativos para explorar trilhas, desafios e certificados da plataforma Digital Innovation One (DIO).

## 📋 Índice

- [Sobre](#sobre)
- [Comandos Disponíveis](#comandos-disponíveis)
- [Interface CLI Interativa](#-interface-cli-interativa)
- [Instalação](#instalação)
- [Uso](#uso)
- [Exemplos](#exemplos)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Melhorias](#melhorias)
- [Documentação](#-documentação)

## 🎯 Sobre

O DIO Explorer é um sistema de comandos slash que permite:
- 📚 Visualizar planos de estudo detalhados de trilhas
- 🎯 Gerar desafios de código personalizados
- 🎓 Criar certificados de conclusão em Markdown
- 🃏 Estudar conceitos com flash cards interativos *(v1.1.0)*
- 🖥️ Usar todos os comandos via **interface CLI interativa com menus** *(v1.3.0)*

## 🛠️ Comandos Disponíveis

### `/trilha <tecnologia>`

Exibe um plano de estudos completo e formatado para uma tecnologia específica.

**Parâmetros:**
- `tecnologia` (obrigatório): Nome da tecnologia ou trilha

**Retorna:**
- Informações gerais da trilha
- Badges disponíveis
- Lives ao vivo
- Promoções ativas
- Plano de estudos dividido em fases
- Próximos passos

**Exemplos:**
```bash
/trilha Python
/trilha JavaScript
/trilha React
/trilha DevOps
```

---

### `/desafio <tecnologia> [nivel]`

Gera um desafio de código aleatório baseado na tecnologia e nível escolhidos.

**Parâmetros:**
- `tecnologia` (obrigatório): Nome da tecnologia
- `nivel` (opcional): Básico, Intermediário ou Avançado

**Retorna:**
- Título e descrição do desafio
- Nível de dificuldade e pontos XP
- Requisitos detalhados
- Dicas para resolução
- Exemplos de entrada/saída
- Recompensas

**Exemplos:**
```bash
/desafio Python
/desafio JavaScript Básico
/desafio Java Intermediário
/desafio React Avançado
```

---

### `/certificado "<nome>" "<tecnologia>"`

Gera um certificado fictício de conclusão em formato Markdown.

**Parâmetros:**
- `nome` (obrigatório): Nome completo do aluno (entre aspas)
- `tecnologia` (obrigatório): Nome da tecnologia/trilha (entre aspas)

**Retorna:**
- Certificado completo em Markdown
- Código de verificação único
- Detalhes da formação
- Competências desenvolvidas
- Arquivo salvo em `docs/certificados-emitidos/`

**Exemplos:**
```bash
/certificado "João Silva" "Python"
/certificado "Maria Santos" "JavaScript"
/certificado "Pedro Oliveira" "Java"
```

---

### `/cards <tecnologia> [categoria|categorias]` *(v1.1.0)*

Exibe flash cards de estudo com perguntas, respostas detalhadas e exemplos de código, integrados às trilhas existentes.

**Parâmetros:**
- `tecnologia` (obrigatório): Nome da tecnologia — Python, Java, JavaScript, React
- `categoria` (opcional): Filtra os cards por tema específico
- `categorias` (opcional): Palavra especial que lista os temas disponíveis

**Retorna:**
- Cards numerados com frente (pergunta) e verso (resposta com código)
- Classificação por dificuldade: 🟢 Fácil / 🟡 Médio / 🔴 Difícil
- XP disponível por sessão
- Resumo com tabela de dificuldade × XP
- Próximos passos integrados aos demais comandos

**Exemplos:**
```bash
/cards Python                    # todos os cards de Python
/cards Python Sintaxe            # apenas cards da categoria Sintaxe
/cards Python categorias         # lista as categorias disponíveis
/cards Java POO                  # cards de Orientação a Objetos em Java
/cards JavaScript categorias     # lista: JS ES6+, Node.js, MongoDB
/cards React React Hooks         # cards sobre hooks do React
```

**Tecnologias com cards disponíveis:**

| Tecnologia | Cards | Categorias | XP Total |
|---|---|---|---|
| Python | 6 | 5 | 120 XP |
| Java | 6 | 4 | 110 XP |
| JavaScript | 6 | 3 | 110 XP |
| React | 6 | 4 | 110 XP |

> 📄 Veja o detalhamento completo da funcionalidade, dados de consumo de recursos e evoluções propostas em [`docs/MELHORIAS.md`](docs/MELHORIAS.md).

---

### `/help`

Exibe a lista completa de comandos disponíveis com descrições e exemplos.

---

## 🖥️ Interface CLI Interativa

*(v1.3.0)* — O DIO Explorer agora inclui uma **interface de terminal interativa** com menus navegáveis por setas (↑↓), autocomplete e paginação automática para saídas longas.

### Como executar

```bash
npm run cli
```

Ou diretamente com `ts-node`:

```bash
npx ts-node cli/index.ts
```

### O que aparece no terminal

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

### Funcionalidades da CLI

| Tela | Descrição |
|---|---|
| **Trilha** | Seleciona tecnologia da lista ou digita livremente |
| **Desafio** | Escolhe tecnologia + nível (Básico / Intermediário / Avançado / Aleatório) |
| **Certificado** | Informa nome completo e escolhe a trilha |
| **Flash Cards** | Seleciona tecnologia e ação (todos / categorias / filtrar por categoria) |

- **Paginação automática:** saídas longas (> 30 linhas) são exibidas página a página — `Enter` avança, `B` volta, `Q` sai
- **Loop de menu:** após cada operação, retorna automaticamente ao menu principal
- **Ctrl+C** em qualquer tela encerra o programa com mensagem de despedida

### Estrutura de arquivos da CLI

```
cli/
├── index.ts          # Menu principal com loop interativo
├── pager.ts          # Paginação — 30 linhas/página, Enter/B/Q
└── screens/
    ├── trilha.ts     # Tela de busca de trilha
    ├── desafio.ts    # Tela de geração de desafio
    ├── certificado.ts# Tela de geração de certificado
    └── cards.ts      # Tela de flash cards
```

---

## 📦 Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Navegue até o diretório
cd projeto_final_dio_formacao_bob/dio_explorer

# Instale as dependências (se necessário)
npm install
```

## 🚀 Uso

### Interface CLI (recomendado para uso interativo)

```bash
npm run cli
```

### Via script programático

#### Importando os Comandos

```typescript
import processarComando from './commands';

// Processar um comando
const resultado = processarComando('/trilha Python');
console.log(resultado);
```

### Usando Comandos Individuais

```typescript
import {
  executarComandoTrilha,
  executarComandoDesafio,
  executarComandoCertificado,
  executarComandoCards
} from './commands';

// Comando trilha
const trilha = executarComandoTrilha('Python');

// Comando desafio
const desafio = executarComandoDesafio('JavaScript', 'Intermediário');

// Comando certificado
const certificado = executarComandoCertificado('João Silva', 'Python');

// Comando cards
const cards = executarComandoCards('Python', 'Sintaxe');
```

## 📚 Exemplos

### Exemplo 1: Explorar Trilha de Python

```typescript
const resultado = processarComando('/trilha Python');
```

**Saída:**
```markdown
# 🎯 Plano de Estudos - Python

📚 **1 trilha(s) encontrada(s)**

---

## 1. Formação Python Developer

### 📊 Informações Gerais
- **Tecnologia:** Python
- **Nível:** Básico
- **Módulos:** 12
- **XP Total:** 15.000 pontos
...
```

### Exemplo 2: Gerar Desafio de JavaScript

```typescript
const resultado = processarComando('/desafio JavaScript Intermediário');
```

**Saída:**
```markdown
# 🎯 Desafio de Código - JavaScript

## To-Do List com LocalStorage

**Dificuldade:** Intermediário | **Pontos:** 250 XP

---

### 📝 Descrição
Desenvolva uma aplicação de lista de tarefas com persistência local e filtros.
...
```

### Exemplo 3: Flash Cards de Python — Categoria Sintaxe

```typescript
const resultado = processarComando('/cards Python Sintaxe');
```

**Saída:**
```markdown
# 🃏 Flash Cards — Python

📚 **Formação:** Formação Python Developer
🎯 **Categoria:** Sintaxe
📇 **Cards nesta sessão:** 2
⭐ **XP disponível:** 30 pontos

## Card 1 de 2

🟢 **Fácil** | 🏷️ Sintaxe | ⭐ 10 XP

### ❓ Frente
> O que é uma list comprehension em Python?

### ✅ Verso
Uma sintaxe concisa para criar listas a partir de iteráveis...

### 🏆 Resumo da Sessão
| Dificuldade | Cards | XP |
|---|---|---|
| 🟢 Fácil   | 1  | 10 XP |
| 🟡 Médio   | 1  | 20 XP |
| 🔴 Difícil | 0 | 0 XP |
| **Total**  | **2** | **30 XP** |
```

### Exemplo 4: Gerar Certificado

```typescript
const resultado = processarComando('/certificado "João Silva" "Python"');
```

**Saída:**
```markdown
# ✅ Certificado Gerado com Sucesso!

🎉 **Parabéns, João Silva!**

Seu certificado de conclusão da formação **Formação Python Developer** foi gerado com sucesso!
...
```

## 📁 Estrutura do Projeto

```
dio_explorer/
├── cli/                       # Interface CLI interativa (v1.3.0)
│   ├── index.ts               # Menu principal com loop interativo
│   ├── pager.ts               # Paginação — 30 linhas/página, Enter/B/Q
│   └── screens/
│       ├── trilha.ts          # Tela de busca de trilha
│       ├── desafio.ts         # Tela de geração de desafio
│       ├── certificado.ts     # Tela de geração de certificado
│       └── cards.ts           # Tela de flash cards
├── commands/
│   ├── index.ts               # Roteador central de comandos slash
│   ├── trilha.ts              # Comando /trilha
│   ├── desafio.ts             # Comando /desafio
│   ├── certificado.ts         # Comando /certificado
│   └── cards.ts               # Comando /cards — flash cards
├── data/
│   └── trilhas_dio.json       # Base de dados das trilhas
├── docs/
│   ├── certificados-emitidos/ # Certificados gerados
│   ├── CHANGELOG.md           # Histórico de versões
│   ├── MELHORIAS.md           # Funcionalidades adicionadas + métricas
│   ├── DESAFIOS_FUTUROS.md    # 23 desafios técnicos propostos
│   ├── EXEMPLOS.md            # Exemplos de saída dos comandos
│   ├── custos_mcp.md          # Previsão de custos de implementação MCP
│   ├── custos_mcp_otimista.md # Cenário otimista de custos
│   ├── ARTIGO_BOB_DIO.md      # Artigo: IBM Bob no dia a dia do dev
│   └── ARTIGO_TRANSICAO_MCP_DIO.md # Artigo: De Slash Commands ao MCP
├── mcp/                       # Servidor MCP (subprojeto independente)
│   ├── src/                   # Código-fonte TypeScript
│   ├── dist/                  # Build compilado
│   └── README.md              # Documentação do servidor MCP
├── tests/                     # Suite de testes unitários
└── README.md                  # Este arquivo
```

## 🎓 Tecnologias Disponíveis

O sistema suporta as seguintes tecnologias:

- **Linguagens:** Python, Java, JavaScript, TypeScript, C#, PHP, Ruby, Go, Rust, Kotlin, Swift
- **Frameworks:** React, Angular, Vue.js, Node.js, Spring, Laravel, Rails, Flutter, Unity
- **Cloud:** AWS, Azure, DevOps
- **Especialidades:** Data Science, Machine Learning, Blockchain, Cybersecurity, QA, UX/UI Design
- **Gestão:** Product Manager, Scrum Master, Arquitetura de Software

## 🔧 Funcionalidades

### Comando `/trilha`
- ✅ Busca por tecnologia ou nome da trilha
- ✅ Informações detalhadas da formação
- ✅ Plano de estudos dividido em fases
- ✅ Badges e conquistas disponíveis
- ✅ Lives ao vivo programadas
- ✅ Promoções ativas

### Comando `/desafio`
- ✅ Desafios específicos por tecnologia
- ✅ Três níveis de dificuldade
- ✅ Requisitos detalhados
- ✅ Dicas para resolução
- ✅ Exemplos práticos
- ✅ Sistema de pontuação XP

### Comando `/certificado`
- ✅ Certificado completo em Markdown
- ✅ Código de verificação único
- ✅ Informações da formação
- ✅ Competências desenvolvidas
- ✅ Badges conquistadas
- ✅ Salvamento automático em arquivo

### Comando `/cards` *(v1.1.0)*
- ✅ Flash cards integrados às trilhas existentes
- ✅ 24 cards em 4 tecnologias (Python, Java, JavaScript, React)
- ✅ Filtro por categoria temática
- ✅ Três níveis de dificuldade com XP proporcional
- ✅ Resumo de sessão com tabela de progresso
- ✅ Listagem de categorias disponíveis
- ✅ Tempo médio de execução < 1 ms por chamada

### Interface CLI *(v1.3.0)*
- ✅ Menu principal navegável com setas (↑↓)
- ✅ Tela dedicada para cada comando (`/trilha`, `/desafio`, `/certificado`, `/cards`)
- ✅ Seleção por lista **ou** digitação livre para tecnologia
- ✅ Seleção de nível de dificuldade com emojis indicativos
- ✅ Filtro de flash cards por categoria com listagem prévia
- ✅ Paginação automática: 30 linhas/página, `Enter` / `B` / `Q`
- ✅ Loop contínuo — retorna ao menu após cada operação
- ✅ Tratamento de `Ctrl+C` com saída graciosa
- ✅ Dependência única adicionada: `@inquirer/prompts ^7.0.0`

## 🚀 Melhorias

O projeto registra seu histórico de evoluções em [`docs/MELHORIAS.md`](docs/MELHORIAS.md), incluindo:

- Descrição detalhada de cada nova funcionalidade
- Arquitetura e decisões de implementação
- **Dados reais de consumo de recursos** (tempo de execução, memória, tamanho)
- Evoluções propostas para versões futuras

## 📝 Notas

- Os certificados são fictícios e gerados para fins educacionais
- Os desafios são exemplos e podem não refletir desafios reais da plataforma DIO
- As trilhas são baseadas em dados simulados

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
- Adicionar novos comandos
- Melhorar os desafios existentes
- Adicionar mais tecnologias
- Corrigir bugs
- Melhorar a documentação

## 📄 Documentação

Toda a documentação do projeto está centralizada na pasta [`docs/`](docs/):

| Arquivo | Descrição |
|---|---|
| [`CHANGELOG.md`](docs/CHANGELOG.md) | Histórico completo de versões — v1.0.0 → v1.2.0 |
| [`MELHORIAS.md`](docs/MELHORIAS.md) | Funcionalidades adicionadas com dados reais de performance |
| [`DESAFIOS_FUTUROS.md`](docs/DESAFIOS_FUTUROS.md) | 23 desafios técnicos propostos para evolução do projeto |
| [`EXEMPLOS.md`](docs/EXEMPLOS.md) | Exemplos de saída de cada comando |
| [`custos_mcp.md`](docs/custos_mcp.md) | Previsão detalhada de Bobcoins para implementação MCP |
| [`custos_mcp_otimista.md`](docs/custos_mcp_otimista.md) | Cenário otimista com simulação turno a turno |
| [`ARTIGO_BOB_DIO.md`](docs/ARTIGO_BOB_DIO.md) | Artigo DIO: IBM Bob no dia a dia do programador |
| [`ARTIGO_TRANSICAO_MCP_DIO.md`](docs/ARTIGO_TRANSICAO_MCP_DIO.md) | Artigo DIO: De Comandos Slash ao MCP |

### Documentação do servidor MCP

| Arquivo | Descrição |
|---|---|
| [`mcp/README.md`](mcp/README.md) | Visão geral, ferramentas disponíveis e exemplos de uso |
| [`mcp/GUIA_INSTALACAO.md`](mcp/GUIA_INSTALACAO.md) | Passo a passo de instalação e configuração |
| [`mcp/EXEMPLO_CONFIGURACAO.md`](mcp/EXEMPLO_CONFIGURACAO.md) | Configuração para Bob e Claude Desktop |
| [`mcp/RESUMO_MCP_SERVER.md`](mcp/RESUMO_MCP_SERVER.md) | Resumo executivo e estatísticas |

## 📄 Licença

Este projeto é parte do Projeto Final da Formação IBM com Bob da DIO.

---

<div align="center">

**Desenvolvido com ❤️ para a comunidade DIO**

🚀 **Continue aprendendo e evoluindo!** 🚀

</div>
