"use strict";
/**
 * Definições de ferramentas MCP para o DIO Explorer
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.toolHandlers = exports.tools = exports.gerarCertificadoSchema = exports.gerarCardsSchema = exports.gerarDesafioSchema = exports.buscarTrilhaSchema = void 0;
const zod_1 = require("zod");
const services_js_1 = require("./services.js");
/**
 * Schema de validação para buscar trilhas
 */
exports.buscarTrilhaSchema = zod_1.z.object({
    tecnologia: zod_1.z.string().min(1).describe('Nome da tecnologia ou trilha a buscar (ex: Python, Java, React)')
});
/**
 * Schema de validação para gerar desafios
 */
exports.gerarDesafioSchema = zod_1.z.object({
    tecnologia: zod_1.z.string().min(1).describe('Tecnologia do desafio (ex: Python, JavaScript, Java)'),
    nivel: zod_1.z.enum(['Básico', 'Intermediário', 'Avançado', 'todos']).optional().default('todos').describe('Nível de dificuldade do desafio')
});
/**
 * Schema de validação para gerar/consultar flash cards
 */
exports.gerarCardsSchema = zod_1.z.object({
    tecnologia: zod_1.z.string().min(1).describe('Tecnologia: Python, Java, JavaScript ou React'),
    categoria: zod_1.z.string().optional().describe('Categoria temática. Ex: POO, Sintaxe, React Hooks'),
    quantidade: zod_1.z.number().int().min(1).max(10).optional().default(3).describe('Quantidade de cards a gerar (1–10). Padrão: 3'),
    dificuldade: zod_1.z.enum(['Fácil', 'Médio', 'Difícil']).optional().default('Médio').describe('Nível de dificuldade dos cards'),
    modo: zod_1.z.enum(['consultar', 'gerar']).optional().default('consultar').describe('"consultar" retorna cards existentes; "gerar" cria novos via IA')
});
/**
 * Schema de validação para gerar certificados
 */
exports.gerarCertificadoSchema = zod_1.z.object({
    nome: zod_1.z.string().min(1).describe('Nome completo do aluno'),
    tecnologia: zod_1.z.string().min(1).describe('Tecnologia ou trilha concluída')
});
/**
 * Definição das ferramentas MCP disponíveis
 */
exports.tools = [
    {
        name: 'buscar_trilha',
        description: 'Busca e retorna informações detalhadas sobre uma trilha de aprendizado da DIO, incluindo módulos, XP, badges e plano de estudos',
        inputSchema: {
            type: 'object',
            properties: {
                tecnologia: {
                    type: 'string',
                    description: 'Nome da tecnologia ou trilha a buscar (ex: Python, Java, React, JavaScript)'
                }
            },
            required: ['tecnologia']
        }
    },
    {
        name: 'gerar_desafio',
        description: 'Gera um desafio de código aleatório baseado na tecnologia e nível de dificuldade especificados',
        inputSchema: {
            type: 'object',
            properties: {
                tecnologia: {
                    type: 'string',
                    description: 'Tecnologia do desafio (ex: Python, JavaScript, Java, React)'
                },
                nivel: {
                    type: 'string',
                    enum: ['Básico', 'Intermediário', 'Avançado', 'todos'],
                    description: 'Nível de dificuldade do desafio',
                    default: 'todos'
                }
            },
            required: ['tecnologia']
        }
    },
    {
        name: 'gerar_certificado',
        description: 'Gera um certificado de conclusão em formato Markdown para uma trilha específica',
        inputSchema: {
            type: 'object',
            properties: {
                nome: {
                    type: 'string',
                    description: 'Nome completo do aluno que concluiu a trilha'
                },
                tecnologia: {
                    type: 'string',
                    description: 'Tecnologia ou trilha concluída (ex: Python, Java, React)'
                }
            },
            required: ['nome', 'tecnologia']
        }
    },
    {
        name: 'gerar_cards',
        description: 'Consulta flash cards de estudo existentes ou gera novos cards via IA para uma tecnologia. Use modo="consultar" para ver cards existentes (Python, Java, JavaScript, React) ou modo="gerar" para criar novos cards com o Bob.',
        inputSchema: {
            type: 'object',
            properties: {
                tecnologia: {
                    type: 'string',
                    description: 'Tecnologia alvo: Python, Java, JavaScript ou React'
                },
                categoria: {
                    type: 'string',
                    description: 'Categoria temática opcional. Ex: POO, Sintaxe, React Hooks, Node.js. Use "categorias" para listar as disponíveis.'
                },
                quantidade: {
                    type: 'number',
                    description: 'Quantidade de cards a gerar em modo gerar (1–10). Padrão: 3',
                    default: 3
                },
                dificuldade: {
                    type: 'string',
                    enum: ['Fácil', 'Médio', 'Difícil'],
                    description: 'Nível de dificuldade dos cards gerados. Padrão: Médio',
                    default: 'Médio'
                },
                modo: {
                    type: 'string',
                    enum: ['consultar', 'gerar'],
                    description: '"consultar" retorna cards existentes do projeto; "gerar" monta prompt para o Bob criar novos cards',
                    default: 'consultar'
                }
            },
            required: ['tecnologia']
        }
    },
    {
        name: 'listar_tecnologias',
        description: 'Lista todas as tecnologias e trilhas disponíveis na plataforma DIO',
        inputSchema: {
            type: 'object',
            properties: {}
        }
    }
];
/**
 * Handlers para execução das ferramentas
 */
exports.toolHandlers = {
    buscar_trilha: async (input) => {
        try {
            exports.buscarTrilhaSchema.parse(input);
            const resultado = (0, services_js_1.buscarTrilhaPorTecnologia)(input.tecnologia);
            return {
                content: [
                    {
                        type: 'text',
                        text: resultado
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `❌ Erro ao buscar trilha: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
                    }
                ],
                isError: true
            };
        }
    },
    gerar_desafio: async (input) => {
        try {
            exports.gerarDesafioSchema.parse(input);
            const resultado = (0, services_js_1.gerarDesafio)(input.tecnologia, input.nivel || 'todos');
            return {
                content: [
                    {
                        type: 'text',
                        text: resultado
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `❌ Erro ao gerar desafio: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
                    }
                ],
                isError: true
            };
        }
    },
    gerar_certificado: async (input) => {
        try {
            exports.gerarCertificadoSchema.parse(input);
            const resultado = (0, services_js_1.gerarCertificado)(input.nome, input.tecnologia);
            return {
                content: [
                    {
                        type: 'text',
                        text: resultado
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `❌ Erro ao gerar certificado: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
                    }
                ],
                isError: true
            };
        }
    },
    gerar_cards: async (input) => {
        try {
            exports.gerarCardsSchema.parse(input);
            if (input.modo === 'gerar') {
                // Retorna o prompt estruturado para o Bob processar e criar os cards
                const prompt = (0, services_js_1.montarPromptGeracaoCards)(input.tecnologia, input.categoria ?? 'Geral', input.quantidade ?? 3, input.dificuldade ?? 'Médio');
                return {
                    content: [
                        {
                            type: 'text',
                            text: `# 🃏 Prompt para Geração de Flash Cards\n\n` +
                                `**Tecnologia:** ${input.tecnologia} | **Categoria:** ${input.categoria ?? 'Geral'} | ` +
                                `**Dificuldade:** ${input.dificuldade ?? 'Médio'} | **Quantidade:** ${input.quantidade ?? 3}\n\n` +
                                `---\n\n` +
                                `O Bob processará o prompt abaixo e gerará os cards em formato JSON:\n\n` +
                                `\`\`\`\n${prompt}\n\`\`\``
                        }
                    ]
                };
            }
            // Modo "consultar": retorna cards existentes de commands/cards.ts
            const resultado = (0, services_js_1.consultarFlashCards)(input.tecnologia, input.categoria);
            return {
                content: [
                    {
                        type: 'text',
                        text: resultado
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `❌ Erro ao processar flash cards: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
                    }
                ],
                isError: true
            };
        }
    },
    listar_tecnologias: async () => {
        try {
            const tecnologias = [
                'Python', 'Java', 'JavaScript', 'React', 'Angular', 'Node.js',
                'DevOps', 'AWS', 'Azure', 'Kotlin', 'Swift', 'Flutter',
                'Go', 'Rust', 'PHP', 'Ruby', 'C#', 'Vue.js', 'Unity', 'Blockchain'
            ];
            let resultado = '# 🚀 Tecnologias Disponíveis na DIO\n\n';
            resultado += 'Lista completa de tecnologias e trilhas disponíveis:\n\n';
            tecnologias.forEach((tech, index) => {
                resultado += `${index + 1}. **${tech}**\n`;
            });
            resultado += '\n---\n\n';
            resultado += '💡 **Dica:** Use `buscar_trilha` com o nome da tecnologia para ver detalhes completos!\n\n';
            resultado += '**Exemplos:**\n';
            resultado += '- `buscar_trilha({ tecnologia: "Python" })`\n';
            resultado += '- `gerar_desafio({ tecnologia: "JavaScript", nivel: "Intermediário" })`\n';
            resultado += '- `gerar_certificado({ nome: "João Silva", tecnologia: "Java" })`';
            return {
                content: [
                    {
                        type: 'text',
                        text: resultado
                    }
                ]
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: 'text',
                        text: `❌ Erro ao listar tecnologias: ${error instanceof Error ? error.message : 'Erro desconhecido'}`
                    }
                ],
                isError: true
            };
        }
    }
};
// Made with Bob
//# sourceMappingURL=tools.js.map