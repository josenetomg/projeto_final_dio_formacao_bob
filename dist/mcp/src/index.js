#!/usr/bin/env node
"use strict";
/**
 * DIO Explorer MCP Server
 *
 * Servidor MCP (Model Context Protocol) para acesso às funcionalidades
 * do DIO Explorer via API, HTTPS e SSO.
 *
 * Suporta:
 * - Busca de trilhas de aprendizado
 * - Geração de desafios de código
 * - Emissão de certificados
 * - Listagem de tecnologias disponíveis
 */
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const tools_js_1 = require("./tools.js");
/**
 * Cria e configura o servidor MCP
 */
class DIOExplorerMCPServer {
    constructor() {
        this.server = new index_js_1.Server({
            name: 'dio-explorer-mcp',
            version: '1.0.0',
        }, {
            capabilities: {
                tools: {},
            },
        });
        this.setupHandlers();
        this.setupErrorHandling();
    }
    /**
     * Configura os handlers do servidor
     */
    setupHandlers() {
        // Handler para listar ferramentas disponíveis
        this.server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => ({
            tools: tools_js_1.tools
        }));
        // Handler para executar ferramentas
        this.server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            try {
                // Verificar se a ferramenta existe
                const handler = tools_js_1.toolHandlers[name];
                if (!handler) {
                    throw new types_js_1.McpError(types_js_1.ErrorCode.MethodNotFound, `Ferramenta desconhecida: ${name}`);
                }
                // Executar a ferramenta
                const result = await handler(args || {});
                return result;
            }
            catch (error) {
                if (error instanceof types_js_1.McpError) {
                    throw error;
                }
                throw new types_js_1.McpError(types_js_1.ErrorCode.InternalError, `Erro ao executar ferramenta ${name}: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
            }
        });
    }
    /**
     * Configura tratamento de erros
     */
    setupErrorHandling() {
        this.server.onerror = (error) => {
            console.error('[MCP Error]', error);
        };
        process.on('SIGINT', async () => {
            await this.server.close();
            process.exit(0);
        });
    }
    /**
     * Inicia o servidor
     */
    async start() {
        const transport = new stdio_js_1.StdioServerTransport();
        await this.server.connect(transport);
        console.error('DIO Explorer MCP Server iniciado com sucesso!');
        console.error('Ferramentas disponíveis:');
        tools_js_1.tools.forEach(tool => {
            console.error(`  - ${tool.name}: ${tool.description}`);
        });
    }
}
/**
 * Inicialização do servidor
 */
async function main() {
    try {
        const server = new DIOExplorerMCPServer();
        await server.start();
    }
    catch (error) {
        console.error('Erro ao iniciar servidor MCP:', error);
        process.exit(1);
    }
}
main();
// Made with Bob
//# sourceMappingURL=index.js.map