"use strict";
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
exports.executarComandoCards = executarComandoCards;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
/**
 * Base de flash cards por tecnologia.
 * Cada card tem frente (pergunta/conceito) e verso (resposta/definição).
 */
const cardsPorTecnologia = {
    Python: [
        {
            frente: 'O que é uma list comprehension em Python?',
            verso: 'Uma sintaxe concisa para criar listas a partir de iteráveis.\n\nExemplo:\n  quadrados = [x**2 for x in range(10)]\n\nEquivalente a:\n  quadrados = []\n  for x in range(10):\n      quadrados.append(x**2)',
            categoria: 'Sintaxe',
            dificuldade: 'Fácil',
            xp: 10,
        },
        {
            frente: 'Qual a diferença entre list e tuple em Python?',
            verso: '• list  → mutável, usa colchetes [ ]\n• tuple → imutável, usa parênteses ( )\n\nTuples são mais rápidas e usadas para dados que não devem mudar.',
            categoria: 'Estruturas de Dados',
            dificuldade: 'Fácil',
            xp: 10,
        },
        {
            frente: 'O que é o GIL (Global Interpreter Lock) do Python?',
            verso: 'Um mutex que protege o acesso aos objetos Python, impedindo que múltiplas threads nativas executem bytecodes Python simultaneamente.\n\nImpacto: limita o paralelismo em CPU-bound threads.\nSolução: usar multiprocessing ou async/await.',
            categoria: 'Concorrência',
            dificuldade: 'Difícil',
            xp: 30,
        },
        {
            frente: 'O que são decorators em Python?',
            verso: 'Funções que recebem outra função como argumento e retornam uma função modificada.\n\nExemplo:\n  @meu_decorator\n  def minha_funcao():\n      pass\n\nUsados para logging, autenticação, cache, etc.',
            categoria: 'POO',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'Qual a diferença entre *args e **kwargs?',
            verso: '• *args   → captura argumentos posicionais extras como tuple\n• **kwargs → captura argumentos nomeados extras como dict\n\nExemplo:\n  def fn(*args, **kwargs):\n      print(args)   # (1, 2, 3)\n      print(kwargs) # {"a": 4}',
            categoria: 'Sintaxe',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é memoization e como implementar em Python?',
            verso: 'Técnica de cache que armazena resultados de funções para entradas já calculadas.\n\nImplementação nativa:\n  from functools import lru_cache\n\n  @lru_cache(maxsize=None)\n  def fibonacci(n):\n      if n < 2: return n\n      return fibonacci(n-1) + fibonacci(n-2)',
            categoria: 'Otimização',
            dificuldade: 'Difícil',
            xp: 30,
        },
    ],
    Java: [
        {
            frente: 'O que é encapsulamento em Java?',
            verso: 'Princípio de OOP que restringe o acesso direto aos atributos de uma classe, expondo-os somente via getters/setters.\n\nExemplo:\n  private String nome;\n  public String getNome() { return nome; }\n  public void setNome(String n) { this.nome = n; }',
            categoria: 'POO',
            dificuldade: 'Fácil',
            xp: 10,
        },
        {
            frente: 'Qual a diferença entre interface e classe abstrata em Java?',
            verso: '• Interface       → contrato puro; suporta múltipla herança; métodos default desde Java 8\n• Classe abstrata → pode ter estado e implementação parcial; herança simples\n\nUse interface para "pode fazer"; use abstrata para "é um".',
            categoria: 'POO',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é o Spring IoC Container?',
            verso: 'O núcleo do Spring Framework que gerencia o ciclo de vida e as dependências dos beans.\n\nInversão de Controle (IoC): a framework cria e injeta dependências em vez do próprio código.\n\nFormas de injeção:\n  • @Autowired no construtor (recomendado)\n  • @Autowired no setter\n  • @Autowired no campo',
            categoria: 'Spring Framework',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que são Streams em Java 8+?',
            verso: 'API para processar sequências de elementos de forma funcional e declarativa.\n\nExemplo:\n  List<String> nomes = pessoas.stream()\n      .filter(p -> p.getIdade() > 18)\n      .map(Pessoa::getNome)\n      .sorted()\n      .collect(Collectors.toList());',
            categoria: 'Java Core',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'Explique o padrão Circuit Breaker em microserviços.',
            verso: 'Padrão que evita chamadas a serviços com falha, protegendo o sistema.\n\nEstados:\n  CLOSED  → chamadas passam normalmente\n  OPEN    → chamadas bloqueadas; retorna fallback\n  HALF-OPEN → testa se serviço se recuperou\n\nImplementação: Resilience4j no Spring Boot.',
            categoria: 'Microservices',
            dificuldade: 'Difícil',
            xp: 30,
        },
        {
            frente: 'O que é JPA e qual sua relação com Hibernate?',
            verso: '• JPA (Jakarta Persistence API) → especificação/contrato para ORM em Java\n• Hibernate → implementação mais popular da especificação JPA\n\nJPA define as anotações (@Entity, @Table, @Id).\nHibernate fornece a implementação concreta.',
            categoria: 'Spring Framework',
            dificuldade: 'Fácil',
            xp: 10,
        },
    ],
    JavaScript: [
        {
            frente: 'O que é o Event Loop em JavaScript?',
            verso: 'Mecanismo que permite JS (single-threaded) executar operações não-bloqueantes.\n\nFluxo:\n  1. Call Stack executa funções síncronas\n  2. Web APIs processam tarefas assíncronas\n  3. Callback Queue recebe os resultados\n  4. Event Loop move callbacks da fila para a stack quando ela está vazia',
            categoria: 'JavaScript ES6+',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'Qual a diferença entre var, let e const?',
            verso: '• var   → escopo de função; sofre hoisting; permite redeclaração\n• let   → escopo de bloco; sem redeclaração; valor pode mudar\n• const → escopo de bloco; deve ser inicializado; referência imutável\n\nBoa prática: prefira const; use let quando precisar reatribuir; evite var.',
            categoria: 'JavaScript ES6+',
            dificuldade: 'Fácil',
            xp: 10,
        },
        {
            frente: 'O que é closure em JavaScript?',
            verso: 'Uma função que "lembra" o escopo léxico onde foi criada, mesmo quando executada fora dele.\n\nExemplo:\n  function contador() {\n    let count = 0;\n    return () => ++count; // closure sobre count\n  }\n  const inc = contador();\n  inc(); // 1\n  inc(); // 2',
            categoria: 'JavaScript ES6+',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'Como funciona Promise.all() vs Promise.race()?',
            verso: '• Promise.all(arr)  → aguarda TODAS resolverem; rejeita se qualquer uma falhar\n• Promise.race(arr) → resolve/rejeita com a PRIMEIRA que terminar\n\nExemplo:\n  await Promise.all([fetchUser(), fetchPosts()]);\n  // ambas em paralelo; espera as duas',
            categoria: 'Node.js',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é prototype chain em JavaScript?',
            verso: 'Mecanismo de herança do JS: cada objeto tem uma propriedade [[Prototype]] que aponta para outro objeto.\n\nQuando uma propriedade não é encontrada no objeto, o JS sobe na cadeia até chegar em null.\n\nExemplo:\n  obj → Object.prototype → null',
            categoria: 'JavaScript ES6+',
            dificuldade: 'Difícil',
            xp: 30,
        },
        {
            frente: 'O que é o MongoDB e quando usá-lo?',
            verso: 'Banco de dados NoSQL orientado a documentos (formato JSON/BSON).\n\nUse quando:\n  ✅ Esquema flexível ou variável\n  ✅ Escalabilidade horizontal\n  ✅ Dados hierárquicos/aninhados\n\nEvite quando:\n  ❌ Transações ACID complexas\n  ❌ Relações altamente normalizadas',
            categoria: 'MongoDB',
            dificuldade: 'Fácil',
            xp: 10,
        },
    ],
    React: [
        {
            frente: 'Qual a diferença entre useState e useReducer?',
            verso: '• useState    → simples; ideal para um valor ou objeto pequeno\n• useReducer  → indicado para estado complexo com múltiplas ações\n\nQuando usar useReducer:\n  - Próximo estado depende do anterior\n  - Múltiplos sub-valores inter-relacionados\n  - Lógica de transição complexa',
            categoria: 'React Hooks',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é o Virtual DOM e como o React o utiliza?',
            verso: 'Representação em memória do DOM real.\n\nCiclo React:\n  1. Estado muda → React cria novo Virtual DOM\n  2. Diffing: compara novo vs anterior\n  3. Reconciliation: aplica apenas as diferenças no DOM real\n\nBenefício: minimiza operações custosas no DOM real.',
            categoria: 'React Básico',
            dificuldade: 'Fácil',
            xp: 10,
        },
        {
            frente: 'Quando usar useCallback e useMemo?',
            verso: '• useCallback(fn, deps) → memoriza a referência da função; evita recriação desnecessária\n• useMemo(fn, deps)     → memoriza o resultado de um cálculo custoso\n\nUse somente quando há problema real de performance — premature optimization é um antipadrão.',
            categoria: 'React Hooks',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é Redux e quando utilizá-lo?',
            verso: 'Biblioteca de gerenciamento de estado global baseada em:\n  • Store    → único estado global\n  • Actions  → objetos que descrevem mudanças\n  • Reducers → funções puras que calculam novo estado\n\nUse quando: múltiplos componentes não relacionados precisam do mesmo estado.',
            categoria: 'Redux',
            dificuldade: 'Médio',
            xp: 20,
        },
        {
            frente: 'O que é Server Side Rendering (SSR) no Next.js?',
            verso: 'Técnica onde o HTML é gerado no servidor a cada requisição, em vez de no browser.\n\nVantagens:\n  ✅ Melhor SEO\n  ✅ Carregamento inicial mais rápido\n  ✅ Funciona sem JavaScript no cliente\n\nNext.js: implemente via getServerSideProps().',
            categoria: 'Next.js',
            dificuldade: 'Difícil',
            xp: 30,
        },
        {
            frente: 'O que é Context API e qual o problema que resolve?',
            verso: 'API nativa do React para compartilhar estado entre componentes sem prop drilling.\n\nExemplo:\n  const TemaContext = createContext();\n\n  <TemaContext.Provider value="dark">\n    <App />\n  </TemaContext.Provider>\n\n  // em qualquer filho:\n  const tema = useContext(TemaContext);',
            categoria: 'React Básico',
            dificuldade: 'Fácil',
            xp: 10,
        },
    ],
};
/**
 * Retorna os flash cards disponíveis para uma tecnologia, com filtro opcional de categoria.
 */
function obterCards(trilha, categoria) {
    const tech = trilha.tecnologia;
    const todos = cardsPorTecnologia[tech] ?? [];
    if (!categoria || categoria.toLowerCase() === 'todos') {
        return todos;
    }
    return todos.filter(c => c.categoria.toLowerCase().includes(categoria.toLowerCase()));
}
/**
 * Formata a exibição de um conjunto de flash cards no modo "estudo"
 * (mostra frente e verso de todos os cards de uma sessão).
 */
function formatarSessaoEstudo(trilha, cards, categoria) {
    const totalXP = cards.reduce((acc, c) => acc + c.xp, 0);
    let out = `# 🃏 Flash Cards — ${trilha.tecnologia}\n\n`;
    out += `📚 **Formação:** ${trilha.nome}\n`;
    out += `🎯 **Categoria:** ${categoria}\n`;
    out += `📇 **Cards nesta sessão:** ${cards.length}\n`;
    out += `⭐ **XP disponível:** ${totalXP} pontos\n\n`;
    out += `---\n\n`;
    cards.forEach((card, idx) => {
        const dificuldadeEmoji = card.dificuldade === 'Fácil' ? '🟢' :
            card.dificuldade === 'Médio' ? '🟡' : '🔴';
        out += `## Card ${idx + 1} de ${cards.length}\n\n`;
        out += `${dificuldadeEmoji} **${card.dificuldade}** | 🏷️ ${card.categoria} | ⭐ ${card.xp} XP\n\n`;
        out += `### ❓ Frente\n\n`;
        out += `> ${card.frente}\n\n`;
        out += `### ✅ Verso\n\n`;
        out += `\`\`\`\n${card.verso}\n\`\`\`\n\n`;
        if (idx < cards.length - 1) {
            out += `---\n\n`;
        }
    });
    out += `---\n\n`;
    out += `### 🏆 Resumo da Sessão\n\n`;
    out += `| Dificuldade | Cards | XP |\n`;
    out += `|---|---|---|\n`;
    const faceis = cards.filter(c => c.dificuldade === 'Fácil');
    const medios = cards.filter(c => c.dificuldade === 'Médio');
    const dificeis = cards.filter(c => c.dificuldade === 'Difícil');
    out += `| 🟢 Fácil   | ${faceis.length}  | ${faceis.reduce((a, c) => a + c.xp, 0)} XP |\n`;
    out += `| 🟡 Médio   | ${medios.length}  | ${medios.reduce((a, c) => a + c.xp, 0)} XP |\n`;
    out += `| 🔴 Difícil | ${dificeis.length} | ${dificeis.reduce((a, c) => a + c.xp, 0)} XP |\n`;
    out += `| **Total**  | **${cards.length}** | **${totalXP} XP** |\n\n`;
    out += `### 🚀 Próximos Passos\n\n`;
    out += `1. Revise os cards que errou\n`;
    out += `2. Use \`/cards ${trilha.tecnologia} <categoria>\` para focar em um tema\n`;
    out += `3. Teste seus conhecimentos com \`/desafio ${trilha.tecnologia}\`\n`;
    out += `4. Quando estiver pronto, obtenha seu \`/certificado\`\n\n`;
    out += `💪 **Continue estudando! Você está ficando ótimo em ${trilha.tecnologia}!**`;
    return out;
}
/**
 * Lista todas as categorias disponíveis para uma tecnologia.
 */
function listarCategorias(trilha) {
    const cards = cardsPorTecnologia[trilha.tecnologia] ?? [];
    const categorias = [...new Set(cards.map(c => c.categoria))];
    let out = `# 🃏 Flash Cards — ${trilha.tecnologia}\n\n`;
    out += `📚 **Formação:** ${trilha.nome}\n`;
    out += `📇 **Total de cards disponíveis:** ${cards.length}\n\n`;
    out += `---\n\n`;
    out += `## 📂 Categorias Disponíveis\n\n`;
    categorias.forEach(cat => {
        const cardsCategoria = cards.filter(c => c.categoria === cat);
        const xpTotal = cardsCategoria.reduce((a, c) => a + c.xp, 0);
        out += `- **${cat}** — ${cardsCategoria.length} cards | ${xpTotal} XP\n`;
    });
    out += `\n---\n\n`;
    out += `**Como usar:**\n\n`;
    out += `\`\`\`\n`;
    out += `/cards ${trilha.tecnologia}                  → todos os cards\n`;
    out += `/cards ${trilha.tecnologia} ${categorias[0] ?? 'Sintaxe'}  → apenas esta categoria\n`;
    out += `\`\`\`\n`;
    return out;
}
/**
 * Ponto de entrada do comando /cards.
 *
 * Uso:
 *   /cards <tecnologia>              → todos os cards da tecnologia
 *   /cards <tecnologia> <categoria>  → cards filtrados por categoria
 *   /cards <tecnologia> categorias   → lista as categorias disponíveis
 */
function executarComandoCards(tecnologia, categoriaOuAcao) {
    try {
        const dataPath = path.join(__dirname, '../data/trilhas_dio.json');
        const jsonData = fs.readFileSync(dataPath, 'utf-8');
        const data = JSON.parse(jsonData);
        // Buscar trilha correspondente
        const trilha = data.trilhas.find(t => t.tecnologia.toLowerCase() === tecnologia.toLowerCase() ||
            t.nome.toLowerCase().includes(tecnologia.toLowerCase()));
        if (!trilha) {
            return (`❌ Tecnologia não encontrada: **${tecnologia}**\n\n` +
                `💡 Tecnologias com flash cards: Python, Java, JavaScript, React\n\n` +
                `Use \`/trilha <tecnologia>\` para ver todas as trilhas disponíveis.`);
        }
        // Verificar se há cards para esta tecnologia
        if (!cardsPorTecnologia[trilha.tecnologia]) {
            return (`⚠️ Ainda não há flash cards para **${trilha.tecnologia}**.\n\n` +
                `💡 Tecnologias disponíveis: Python, Java, JavaScript, React\n\n` +
                `Enquanto isso, pratique com \`/desafio ${trilha.tecnologia}\`!`);
        }
        // Ação especial: listar categorias
        if (categoriaOuAcao?.toLowerCase() === 'categorias') {
            return listarCategorias(trilha);
        }
        // Obter cards (com ou sem filtro de categoria)
        const cards = obterCards(trilha, categoriaOuAcao);
        const labelCategoria = categoriaOuAcao ?? 'Todos';
        if (cards.length === 0) {
            return (`❌ Nenhum card encontrado para a categoria **${categoriaOuAcao}** em ${trilha.tecnologia}.\n\n` +
                `Use \`/cards ${trilha.tecnologia} categorias\` para ver as categorias disponíveis.`);
        }
        return formatarSessaoEstudo(trilha, cards, labelCategoria);
    }
    catch (error) {
        return `❌ Erro ao carregar flash cards: ${error instanceof Error ? error.message : 'Erro desconhecido'}`;
    }
}
// Made with Bob
//# sourceMappingURL=cards.js.map