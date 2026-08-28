"use strict";
/**
 * Serviços do DIO Explorer - Implementações locais
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscarTrilhaPorTecnologia = buscarTrilhaPorTecnologia;
exports.gerarDesafio = gerarDesafio;
exports.gerarCertificado = gerarCertificado;
exports.consultarFlashCards = consultarFlashCards;
exports.montarPromptGeracaoCards = montarPromptGeracaoCards;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const url_1 = require("url");
const __filename = (0, url_1.fileURLToPath)(import.meta.url);
const __dirname = path.dirname(__filename);
/**
 * Carrega os dados das trilhas do arquivo JSON
 */
function carregarTrilhas() {
    const dataPath = path.join(__dirname, '../../data/trilhas_dio.json');
    const jsonData = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(jsonData);
}
/**
 * Busca trilhas por tecnologia
 */
function buscarTrilhaPorTecnologia(tecnologia) {
    try {
        const data = carregarTrilhas();
        const trilhasEncontradas = data.trilhas.filter(trilha => trilha.tecnologia.toLowerCase().includes(tecnologia.toLowerCase()) ||
            trilha.nome.toLowerCase().includes(tecnologia.toLowerCase()));
        if (trilhasEncontradas.length === 0) {
            return `❌ Nenhuma trilha encontrada para a tecnologia: **${tecnologia}**\n\n` +
                `💡 Tecnologias disponíveis: Python, Java, JavaScript, React, Angular, Node.js, DevOps, AWS, Azure, Kotlin, Swift, Flutter, Go, Rust, PHP, Ruby, C#, Vue.js, Unity, Blockchain, e mais!`;
        }
        let resultado = `# 🎯 Plano de Estudos - ${tecnologia}\n\n`;
        resultado += `📚 **${trilhasEncontradas.length} trilha(s) encontrada(s)**\n\n`;
        resultado += `---\n\n`;
        trilhasEncontradas.forEach((trilha, index) => {
            resultado += `## ${index + 1}. ${trilha.nome}\n\n`;
            resultado += `### 📊 Informações Gerais\n`;
            resultado += `- **Tecnologia:** ${trilha.tecnologia}\n`;
            resultado += `- **Nível:** ${trilha.nivel}\n`;
            resultado += `- **Módulos:** ${trilha.numeroModulos}\n`;
            resultado += `- **XP Total:** ${trilha.xpTotal.toLocaleString('pt-BR')} pontos\n`;
            resultado += `- **Acesso Vitalício:** ${trilha.vitalicio ? '✅ Sim' : '❌ Não'}\n\n`;
            resultado += `### 🏆 Badges Disponíveis\n`;
            trilha.badgesDisponiveis.forEach(badge => {
                resultado += `- 🎖️ ${badge}\n`;
            });
            resultado += `\n`;
            if (trilha.livesAoVivo.length > 0) {
                resultado += `### 🎥 Lives ao Vivo\n`;
                trilha.livesAoVivo.forEach(live => {
                    resultado += `- 📺 ${live}\n`;
                });
                resultado += `\n`;
            }
            if (trilha.promocoes.length > 0) {
                resultado += `### 🎁 Promoções Ativas\n`;
                trilha.promocoes.forEach(promo => {
                    resultado += `- 🔥 ${promo}\n`;
                });
                resultado += `\n`;
            }
            resultado += `### 📝 Plano de Estudos Sugerido\n\n`;
            resultado += `#### Fase 1: Fundamentos (Módulos 1-${Math.ceil(trilha.numeroModulos / 3)})\n`;
            resultado += `- Conceitos básicos e sintaxe\n`;
            resultado += `- Estruturas de dados fundamentais\n`;
            resultado += `- Primeiros projetos práticos\n`;
            resultado += `- **Tempo estimado:** ${Math.ceil(trilha.numeroModulos / 3)} semanas\n\n`;
            resultado += `#### Fase 2: Intermediário (Módulos ${Math.ceil(trilha.numeroModulos / 3) + 1}-${Math.ceil(trilha.numeroModulos * 2 / 3)})\n`;
            resultado += `- Conceitos avançados\n`;
            resultado += `- Padrões de projeto\n`;
            resultado += `- Desenvolvimento de aplicações completas\n`;
            resultado += `- **Tempo estimado:** ${Math.ceil(trilha.numeroModulos / 3)} semanas\n\n`;
            resultado += `#### Fase 3: Avançado (Módulos ${Math.ceil(trilha.numeroModulos * 2 / 3) + 1}-${trilha.numeroModulos})\n`;
            resultado += `- Arquitetura e boas práticas\n`;
            resultado += `- Otimização e performance\n`;
            resultado += `- Projeto final integrador\n`;
            resultado += `- **Tempo estimado:** ${trilha.numeroModulos - Math.ceil(trilha.numeroModulos * 2 / 3)} semanas\n\n`;
            if (index < trilhasEncontradas.length - 1) {
                resultado += `---\n\n`;
            }
        });
        return resultado;
    }
    catch (error) {
        return `❌ Erro ao carregar as trilhas: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
}
/**
 * Gera um desafio de código
 */
function gerarDesafio(tecnologia, nivel = 'todos') {
    try {
        const data = carregarTrilhas();
        const trilhaEncontrada = data.trilhas.find(trilha => trilha.tecnologia.toLowerCase() === tecnologia.toLowerCase() ||
            trilha.nome.toLowerCase().includes(tecnologia.toLowerCase()));
        if (!trilhaEncontrada) {
            return `❌ Tecnologia não encontrada: **${tecnologia}**\n\n` +
                `💡 Use a ferramenta \`listar_tecnologias\` para ver as opções disponíveis.`;
        }
        const desafio = {
            titulo: `Projeto Prático em ${trilhaEncontrada.tecnologia}`,
            descricao: `Desenvolva uma aplicação completa utilizando ${trilhaEncontrada.tecnologia} aplicando as melhores práticas e padrões de projeto.`,
            dificuldade: nivel === 'todos' ? 'Intermediário' : nivel,
            pontos: nivel === 'Básico' ? 100 : nivel === 'Intermediário' ? 250 : 500,
            requisitos: [
                `Implementar funcionalidades core em ${trilhaEncontrada.tecnologia}`,
                'Seguir padrões de código limpo',
                'Adicionar tratamento de erros',
                'Documentar o código',
                'Criar testes unitários'
            ],
            dicas: [
                `Consulte a documentação oficial de ${trilhaEncontrada.tecnologia}`,
                'Divida o problema em partes menores',
                'Teste incrementalmente',
                'Peça feedback da comunidade'
            ],
            exemplos: [
                { entrada: 'Funcionalidade principal', saida: 'Resultado esperado conforme requisitos' }
            ]
        };
        let resultado = `# 🎯 Desafio de Código - ${trilhaEncontrada.tecnologia}\n\n`;
        resultado += `## ${desafio.titulo}\n\n`;
        resultado += `**Dificuldade:** ${desafio.dificuldade} | **Pontos:** ${desafio.pontos} XP\n\n`;
        resultado += `---\n\n`;
        resultado += `### 📝 Descrição\n\n`;
        resultado += `${desafio.descricao}\n\n`;
        resultado += `### ✅ Requisitos\n\n`;
        desafio.requisitos.forEach((req, index) => {
            resultado += `${index + 1}. ${req}\n`;
        });
        resultado += `\n`;
        resultado += `### 💡 Dicas\n\n`;
        desafio.dicas.forEach(dica => {
            resultado += `- 💭 ${dica}\n`;
        });
        resultado += `\n`;
        resultado += `### 🏆 Recompensas\n\n`;
        resultado += `- ⭐ ${desafio.pontos} XP ao completar\n`;
        resultado += `- 🎖️ Badge de conclusão\n`;
        resultado += `- 📈 Progresso na trilha ${trilhaEncontrada.nome}\n\n`;
        return resultado;
    }
    catch (error) {
        return `❌ Erro ao gerar desafio: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
}
/**
 * Gera um certificado de conclusão
 */
function gerarCertificado(nomeUsuario, tecnologia) {
    try {
        if (!nomeUsuario || nomeUsuario.trim().length === 0) {
            return `❌ Por favor, forneça seu nome.`;
        }
        const data = carregarTrilhas();
        const trilhaEncontrada = data.trilhas.find(trilha => trilha.tecnologia.toLowerCase() === tecnologia.toLowerCase() ||
            trilha.nome.toLowerCase().includes(tecnologia.toLowerCase()));
        if (!trilhaEncontrada) {
            return `❌ Trilha não encontrada para: **${tecnologia}**\n\n` +
                `💡 Use a ferramenta \`listar_tecnologias\` para ver as opções disponíveis.`;
        }
        const meses = [
            'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
            'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
        ];
        const dataAtual = new Date();
        const dia = dataAtual.getDate();
        const mes = meses[dataAtual.getMonth()];
        const ano = dataAtual.getFullYear();
        const dataEmissao = `${dia} de ${mes} de ${ano}`;
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000);
        const codigoCertificado = `DIO-${timestamp}-${random}`;
        const cargaHoraria = trilhaEncontrada.numeroModulos * 2.5;
        // Criar diretório de certificados se não existir
        const certDir = path.join(__dirname, '../../docs/certificados-emitidos');
        if (!fs.existsSync(certDir)) {
            fs.mkdirSync(certDir, { recursive: true });
        }
        let certificado = `---\n`;
        certificado += `title: Certificado de Conclusão\n`;
        certificado += `student: ${nomeUsuario}\n`;
        certificado += `course: ${trilhaEncontrada.nome}\n`;
        certificado += `date: ${dataEmissao}\n`;
        certificado += `code: ${codigoCertificado}\n`;
        certificado += `---\n\n`;
        certificado += `<div align="center">\n\n`;
        certificado += `# 🎓 CERTIFICADO DE CONCLUSÃO\n\n`;
        certificado += `---\n\n`;
        certificado += `## Digital Innovation One\n\n`;
        certificado += `### Plataforma de Educação em Tecnologia\n\n`;
        certificado += `---\n\n`;
        certificado += `</div>\n\n`;
        certificado += `<br>\n\n`;
        certificado += `<div align="center">\n\n`;
        certificado += `## Certificamos que\n\n`;
        certificado += `# **${nomeUsuario.toUpperCase()}**\n\n`;
        certificado += `</div>\n\n`;
        certificado += `<br>\n\n`;
        certificado += `<div align="center">\n\n`;
        certificado += `Concluiu com êxito a formação\n\n`;
        certificado += `## **${trilhaEncontrada.nome}**\n\n`;
        certificado += `</div>\n\n`;
        certificado += `<br>\n\n`;
        certificado += `---\n\n`;
        certificado += `### 📊 Detalhes da Formação\n\n`;
        certificado += `| Informação | Detalhes |\n`;
        certificado += `|------------|----------|\n`;
        certificado += `| **Tecnologia** | ${trilhaEncontrada.tecnologia} |\n`;
        certificado += `| **Nível** | ${trilhaEncontrada.nivel} |\n`;
        certificado += `| **Módulos Concluídos** | ${trilhaEncontrada.numeroModulos} |\n`;
        certificado += `| **Carga Horária** | ${cargaHoraria} horas |\n`;
        certificado += `| **XP Conquistado** | ${trilhaEncontrada.xpTotal.toLocaleString('pt-BR')} pontos |\n`;
        certificado += `| **Data de Conclusão** | ${dataEmissao} |\n\n`;
        certificado += `---\n\n`;
        certificado += `<div align="center">\n\n`;
        certificado += `### 📜 Código de Verificação\n\n`;
        certificado += `\`\`\`\n`;
        certificado += `${codigoCertificado}\n`;
        certificado += `\`\`\`\n\n`;
        certificado += `</div>\n`;
        // Salvar certificado
        const nomeArquivo = `certificado_${nomeUsuario.replace(/\s+/g, '_')}_${trilhaEncontrada.tecnologia}_${Date.now()}.md`;
        const caminhoArquivo = path.join(certDir, nomeArquivo);
        fs.writeFileSync(caminhoArquivo, certificado, 'utf-8');
        let resultado = `# ✅ Certificado Gerado com Sucesso!\n\n`;
        resultado += `🎉 **Parabéns, ${nomeUsuario}!**\n\n`;
        resultado += `Seu certificado de conclusão da formação **${trilhaEncontrada.nome}** foi gerado!\n\n`;
        resultado += `---\n\n`;
        resultado += `### 📄 Informações do Certificado\n\n`;
        resultado += `- **Aluno:** ${nomeUsuario}\n`;
        resultado += `- **Formação:** ${trilhaEncontrada.nome}\n`;
        resultado += `- **Tecnologia:** ${trilhaEncontrada.tecnologia}\n`;
        resultado += `- **Carga Horária:** ${cargaHoraria} horas\n`;
        resultado += `- **Código:** \`${codigoCertificado}\`\n`;
        resultado += `- **Arquivo:** \`${caminhoArquivo}\`\n\n`;
        return resultado;
    }
    catch (error) {
        return `❌ Erro ao gerar certificado: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
}
/** Base de flash cards espelhada de commands/cards.ts */
const cardsPorTecnologia = {
    Python: [
        { frente: 'O que é uma list comprehension em Python?', verso: 'Uma sintaxe concisa para criar listas a partir de iteráveis.\n\nExemplo:\n  quadrados = [x**2 for x in range(10)]', categoria: 'Sintaxe', dificuldade: 'Fácil', xp: 10 },
        { frente: 'Qual a diferença entre list e tuple em Python?', verso: '• list  → mutável, usa colchetes [ ]\n• tuple → imutável, usa parênteses ( )\n\nTuples são mais rápidas e usadas para dados que não devem mudar.', categoria: 'Estruturas de Dados', dificuldade: 'Fácil', xp: 10 },
        { frente: 'O que é o GIL (Global Interpreter Lock) do Python?', verso: 'Um mutex que protege o acesso aos objetos Python, impedindo múltiplas threads nativas simultaneamente.\n\nSolução: usar multiprocessing ou async/await.', categoria: 'Concorrência', dificuldade: 'Difícil', xp: 30 },
        { frente: 'O que são decorators em Python?', verso: 'Funções que recebem outra função como argumento e retornam uma versão modificada.\n\nExemplo:\n  @meu_decorator\n  def minha_funcao(): pass', categoria: 'POO', dificuldade: 'Médio', xp: 20 },
        { frente: 'Qual a diferença entre *args e **kwargs?', verso: '• *args   → argumentos posicionais extras como tuple\n• **kwargs → argumentos nomeados extras como dict', categoria: 'Sintaxe', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é memoization e como implementar em Python?', verso: 'Cache de resultados de funções para entradas já calculadas.\n\nImplementação:\n  from functools import lru_cache\n  @lru_cache(maxsize=None)\n  def fibonacci(n): ...', categoria: 'Otimização', dificuldade: 'Difícil', xp: 30 },
    ],
    Java: [
        { frente: 'O que é encapsulamento em Java?', verso: 'Princípio de OOP que restringe acesso direto aos atributos via getters/setters.\n\nExemplo:\n  private String nome;\n  public String getNome() { return nome; }', categoria: 'POO', dificuldade: 'Fácil', xp: 10 },
        { frente: 'Qual a diferença entre interface e classe abstrata em Java?', verso: '• Interface → contrato puro; múltipla herança; métodos default desde Java 8\n• Classe abstrata → pode ter estado e implementação parcial; herança simples', categoria: 'POO', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é o Spring IoC Container?', verso: 'Gerencia o ciclo de vida e dependências dos beans via Inversão de Controle.\n\nFormas de injeção:\n  • @Autowired no construtor (recomendado)\n  • @Autowired no setter\n  • @Autowired no campo', categoria: 'Spring Framework', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que são Streams em Java 8+?', verso: 'API para processar sequências de elementos de forma funcional.\n\nExemplo:\n  pessoas.stream()\n    .filter(p -> p.getIdade() > 18)\n    .map(Pessoa::getNome)\n    .collect(Collectors.toList())', categoria: 'Java Core', dificuldade: 'Médio', xp: 20 },
        { frente: 'Explique o padrão Circuit Breaker em microserviços.', verso: 'Evita chamadas a serviços com falha.\n\nEstados: CLOSED → OPEN → HALF-OPEN\n\nImplementação: Resilience4j no Spring Boot.', categoria: 'Microservices', dificuldade: 'Difícil', xp: 30 },
        { frente: 'O que é JPA e qual sua relação com Hibernate?', verso: '• JPA → especificação/contrato para ORM em Java\n• Hibernate → implementação mais popular da JPA\n\nJPA define @Entity, @Table, @Id. Hibernate provê a implementação.', categoria: 'Spring Framework', dificuldade: 'Fácil', xp: 10 },
    ],
    JavaScript: [
        { frente: 'O que é o Event Loop em JavaScript?', verso: 'Mecanismo que permite JS (single-threaded) executar operações não-bloqueantes.\n\nFluxo: Call Stack → Web APIs → Callback Queue → Event Loop move para a stack.', categoria: 'JavaScript ES6+', dificuldade: 'Médio', xp: 20 },
        { frente: 'Qual a diferença entre var, let e const?', verso: '• var   → escopo de função; hoisting; permite redeclaração\n• let   → escopo de bloco; sem redeclaração\n• const → escopo de bloco; referência imutável', categoria: 'JavaScript ES6+', dificuldade: 'Fácil', xp: 10 },
        { frente: 'O que é closure em JavaScript?', verso: 'Função que lembra o escopo léxico onde foi criada.\n\nExemplo:\n  function contador() {\n    let count = 0;\n    return () => ++count;\n  }', categoria: 'JavaScript ES6+', dificuldade: 'Médio', xp: 20 },
        { frente: 'Como funciona Promise.all() vs Promise.race()?', verso: '• Promise.all(arr)  → aguarda TODAS resolverem\n• Promise.race(arr) → resolve/rejeita com a PRIMEIRA\n\nawait Promise.all([fetchUser(), fetchPosts()]);', categoria: 'Node.js', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é prototype chain em JavaScript?', verso: 'Mecanismo de herança: cada objeto tem [[Prototype]] apontando para outro.\n\nCadeia: obj → Object.prototype → null', categoria: 'JavaScript ES6+', dificuldade: 'Difícil', xp: 30 },
        { frente: 'O que é o MongoDB e quando usá-lo?', verso: 'Banco NoSQL orientado a documentos (JSON/BSON).\n\nUse quando: esquema flexível, escalabilidade horizontal, dados hierárquicos.\nEvite: transações ACID complexas.', categoria: 'MongoDB', dificuldade: 'Fácil', xp: 10 },
    ],
    React: [
        { frente: 'Qual a diferença entre useState e useReducer?', verso: '• useState    → simples, ideal para um valor\n• useReducer  → estado complexo com múltiplas ações\n\nUse useReducer quando o próximo estado depende do anterior.', categoria: 'React Hooks', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é o Virtual DOM e como o React o utiliza?', verso: 'Representação em memória do DOM real.\n\nCiclo: mudança → novo Virtual DOM → diffing → reconciliation → DOM real atualizado.', categoria: 'React Básico', dificuldade: 'Fácil', xp: 10 },
        { frente: 'Quando usar useCallback e useMemo?', verso: '• useCallback(fn, deps) → memoriza referência da função\n• useMemo(fn, deps)     → memoriza resultado de cálculo custoso\n\nUse apenas quando há problema real de performance.', categoria: 'React Hooks', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é Redux e quando utilizá-lo?', verso: 'Gerenciamento de estado global: Store + Actions + Reducers.\n\nUse quando múltiplos componentes não relacionados precisam do mesmo estado.', categoria: 'Redux', dificuldade: 'Médio', xp: 20 },
        { frente: 'O que é Server Side Rendering (SSR) no Next.js?', verso: 'HTML gerado no servidor a cada requisição.\n\nVantagens: melhor SEO, carregamento inicial mais rápido.\nNext.js: implemente via getServerSideProps().', categoria: 'Next.js', dificuldade: 'Difícil', xp: 30 },
        { frente: 'O que é Context API e qual o problema que resolve?', verso: 'API nativa para compartilhar estado sem prop drilling.\n\nExemplo:\n  const TemaCtx = createContext();\n  <TemaCtx.Provider value="dark"><App /></TemaCtx.Provider>', categoria: 'React Básico', dificuldade: 'Fácil', xp: 10 },
    ],
};
/**
 * Consulta flash cards existentes para uma tecnologia/categoria.
 * Implementação autossuficiente — não depende de módulo externo compilado.
 */
function consultarFlashCards(tecnologia, categoria) {
    try {
        const data = carregarTrilhas();
        const trilha = data.trilhas.find(t => t.tecnologia.toLowerCase() === tecnologia.toLowerCase() ||
            t.nome.toLowerCase().includes(tecnologia.toLowerCase()));
        if (!trilha) {
            return `❌ Tecnologia não encontrada: **${tecnologia}**\n\n` +
                `💡 Tecnologias com flash cards: Python, Java, JavaScript, React`;
        }
        const todos = cardsPorTecnologia[trilha.tecnologia] ?? [];
        if (todos.length === 0) {
            return `⚠️ Ainda não há flash cards para **${trilha.tecnologia}**.\n\n` +
                `💡 Tecnologias disponíveis: Python, Java, JavaScript, React`;
        }
        // Ação especial: listar categorias
        if (categoria?.toLowerCase() === 'categorias') {
            const cats = [...new Set(todos.map(c => c.categoria))];
            let out = `# 🃏 Flash Cards — ${trilha.tecnologia}\n\n`;
            out += `📚 **Formação:** ${trilha.nome}\n`;
            out += `📇 **Total de cards:** ${todos.length}\n\n---\n\n## 📂 Categorias Disponíveis\n\n`;
            cats.forEach(cat => {
                const cc = todos.filter(c => c.categoria === cat);
                out += `- **${cat}** — ${cc.length} cards | ${cc.reduce((a, c) => a + c.xp, 0)} XP\n`;
            });
            return out;
        }
        // Filtrar por categoria se fornecida
        const cards = categoria
            ? todos.filter(c => c.categoria.toLowerCase().includes(categoria.toLowerCase()))
            : todos;
        if (cards.length === 0) {
            return `❌ Nenhum card encontrado para a categoria **${categoria}** em ${trilha.tecnologia}.\n\n` +
                `Use \`gerar_cards\` com categoria="categorias" para ver as disponíveis.`;
        }
        const totalXP = cards.reduce((a, c) => a + c.xp, 0);
        let out = `# 🃏 Flash Cards — ${trilha.tecnologia}\n\n`;
        out += `📚 **Formação:** ${trilha.nome}\n`;
        out += `🎯 **Categoria:** ${categoria ?? 'Todos'}\n`;
        out += `📇 **Cards nesta sessão:** ${cards.length}\n`;
        out += `⭐ **XP disponível:** ${totalXP} pontos\n\n---\n\n`;
        cards.forEach((card, idx) => {
            const emoji = card.dificuldade === 'Fácil' ? '🟢' : card.dificuldade === 'Médio' ? '🟡' : '🔴';
            out += `## Card ${idx + 1} de ${cards.length}\n\n`;
            out += `${emoji} **${card.dificuldade}** | 🏷️ ${card.categoria} | ⭐ ${card.xp} XP\n\n`;
            out += `### ❓ Frente\n\n> ${card.frente}\n\n`;
            out += `### ✅ Verso\n\n\`\`\`\n${card.verso}\n\`\`\`\n\n`;
            if (idx < cards.length - 1)
                out += `---\n\n`;
        });
        const faceis = cards.filter(c => c.dificuldade === 'Fácil');
        const medios = cards.filter(c => c.dificuldade === 'Médio');
        const dificeis = cards.filter(c => c.dificuldade === 'Difícil');
        out += `---\n\n### 🏆 Resumo da Sessão\n\n`;
        out += `| Dificuldade | Cards | XP |\n|---|---|---|\n`;
        out += `| 🟢 Fácil   | ${faceis.length} | ${faceis.reduce((a, c) => a + c.xp, 0)} XP |\n`;
        out += `| 🟡 Médio   | ${medios.length} | ${medios.reduce((a, c) => a + c.xp, 0)} XP |\n`;
        out += `| 🔴 Difícil | ${dificeis.length} | ${dificeis.reduce((a, c) => a + c.xp, 0)} XP |\n`;
        out += `| **Total**  | **${cards.length}** | **${totalXP} XP** |\n`;
        return out;
    }
    catch (error) {
        return `❌ Erro ao consultar flash cards: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
}
/**
 * Monta um prompt estruturado para o Bob gerar novos flash cards.
 * Retorna o prompt em texto — o Bob o processa e produz os cards em JSON.
 */
function montarPromptGeracaoCards(tecnologia, categoria, quantidade, dificuldade) {
    const xp = dificuldade === 'Fácil' ? 10 : dificuldade === 'Difícil' ? 30 : 20;
    return `Você é um especialista em ${tecnologia}. Gere ${quantidade} flash card(s) de estudo no formato JSON abaixo, para a categoria "${categoria}" com dificuldade "${dificuldade}".

FORMATO OBRIGATÓRIO (array JSON):
[
  {
    "frente": "Pergunta clara e objetiva sobre o conceito",
    "verso": "Resposta completa com exemplo de código quando aplicável",
    "categoria": "${categoria}",
    "dificuldade": "${dificuldade}",
    "xp": ${xp}
  }
]

REGRAS:
- A frente deve ser uma pergunta técnica real de entrevista ou conceito fundamental de ${tecnologia}
- O verso deve ter resposta didática com exemplo de código em bloco de texto simples
- Use apenas aspas duplas no JSON
- Responda APENAS com o array JSON, sem texto adicional, sem blocos de código markdown

Tecnologia: ${tecnologia}
Categoria: ${categoria}
Dificuldade: ${dificuldade}
Quantidade: ${quantidade}`;
}
// Made with Bob
//# sourceMappingURL=services.js.map