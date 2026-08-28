/**
 * Definições de ferramentas MCP para o DIO Explorer
 */
import { z } from 'zod';
import type { ToolInput } from './types.js';
/**
 * Schema de validação para buscar trilhas
 */
export declare const buscarTrilhaSchema: z.ZodObject<{
    tecnologia: z.ZodString;
}, "strip", z.ZodTypeAny, {
    tecnologia: string;
}, {
    tecnologia: string;
}>;
/**
 * Schema de validação para gerar desafios
 */
export declare const gerarDesafioSchema: z.ZodObject<{
    tecnologia: z.ZodString;
    nivel: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Básico", "Intermediário", "Avançado", "todos"]>>>;
}, "strip", z.ZodTypeAny, {
    tecnologia: string;
    nivel: "Básico" | "Intermediário" | "Avançado" | "todos";
}, {
    tecnologia: string;
    nivel?: "Básico" | "Intermediário" | "Avançado" | "todos" | undefined;
}>;
/**
 * Schema de validação para gerar/consultar flash cards
 */
export declare const gerarCardsSchema: z.ZodObject<{
    tecnologia: z.ZodString;
    categoria: z.ZodOptional<z.ZodString>;
    quantidade: z.ZodDefault<z.ZodOptional<z.ZodNumber>>;
    dificuldade: z.ZodDefault<z.ZodOptional<z.ZodEnum<["Fácil", "Médio", "Difícil"]>>>;
    modo: z.ZodDefault<z.ZodOptional<z.ZodEnum<["consultar", "gerar"]>>>;
}, "strip", z.ZodTypeAny, {
    tecnologia: string;
    quantidade: number;
    dificuldade: "Fácil" | "Médio" | "Difícil";
    modo: "consultar" | "gerar";
    categoria?: string | undefined;
}, {
    tecnologia: string;
    categoria?: string | undefined;
    quantidade?: number | undefined;
    dificuldade?: "Fácil" | "Médio" | "Difícil" | undefined;
    modo?: "consultar" | "gerar" | undefined;
}>;
/**
 * Schema de validação para gerar certificados
 */
export declare const gerarCertificadoSchema: z.ZodObject<{
    nome: z.ZodString;
    tecnologia: z.ZodString;
}, "strip", z.ZodTypeAny, {
    tecnologia: string;
    nome: string;
}, {
    tecnologia: string;
    nome: string;
}>;
/**
 * Definição das ferramentas MCP disponíveis
 */
export declare const tools: ({
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            tecnologia: {
                type: string;
                description: string;
            };
            nivel?: undefined;
            nome?: undefined;
            categoria?: undefined;
            quantidade?: undefined;
            dificuldade?: undefined;
            modo?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            tecnologia: {
                type: string;
                description: string;
            };
            nivel: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            nome?: undefined;
            categoria?: undefined;
            quantidade?: undefined;
            dificuldade?: undefined;
            modo?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            nome: {
                type: string;
                description: string;
            };
            tecnologia: {
                type: string;
                description: string;
            };
            nivel?: undefined;
            categoria?: undefined;
            quantidade?: undefined;
            dificuldade?: undefined;
            modo?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            tecnologia: {
                type: string;
                description: string;
            };
            categoria: {
                type: string;
                description: string;
            };
            quantidade: {
                type: string;
                description: string;
                default: number;
            };
            dificuldade: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            modo: {
                type: string;
                enum: string[];
                description: string;
                default: string;
            };
            nivel?: undefined;
            nome?: undefined;
        };
        required: string[];
    };
} | {
    name: string;
    description: string;
    inputSchema: {
        type: string;
        properties: {
            tecnologia?: undefined;
            nivel?: undefined;
            nome?: undefined;
            categoria?: undefined;
            quantidade?: undefined;
            dificuldade?: undefined;
            modo?: undefined;
        };
        required?: undefined;
    };
})[];
/**
 * Handlers para execução das ferramentas
 */
export declare const toolHandlers: {
    buscar_trilha: (input: ToolInput) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        isError?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
    gerar_desafio: (input: ToolInput) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        isError?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
    gerar_certificado: (input: ToolInput) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        isError?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
    gerar_cards: (input: ToolInput) => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        isError?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
    listar_tecnologias: () => Promise<{
        content: {
            type: string;
            text: string;
        }[];
        isError?: undefined;
    } | {
        content: {
            type: string;
            text: string;
        }[];
        isError: boolean;
    }>;
};
//# sourceMappingURL=tools.d.ts.map