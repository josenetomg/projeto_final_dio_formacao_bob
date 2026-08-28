"use strict";
/**
 * Utilitário de exibição paginada para saídas longas no terminal.
 * Divide o texto em páginas de N linhas e navega com Enter / Q.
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
exports.mostrarComPaginacao = mostrarComPaginacao;
exports.mostrarResultado = mostrarResultado;
const readline = __importStar(require("readline"));
const PAGE_SIZE = 30; // linhas por página
/**
 * Exibe texto longo com paginação interativa.
 * - Enter / Espaço → próxima página
 * - Q / Ctrl+C    → sair
 */
async function mostrarComPaginacao(texto, titulo) {
    const linhas = texto.split('\n');
    const totalPaginas = Math.ceil(linhas.length / PAGE_SIZE);
    let pagina = 0;
    const renderPagina = () => {
        console.clear();
        // Cabeçalho
        const barra = '─'.repeat(70);
        if (titulo) {
            console.log(`\n${barra}`);
            console.log(` ${titulo}`);
            console.log(barra);
        }
        // Conteúdo da página
        const inicio = pagina * PAGE_SIZE;
        const fim = Math.min(inicio + PAGE_SIZE, linhas.length);
        console.log(linhas.slice(inicio, fim).join('\n'));
        // Rodapé de navegação
        console.log(`\n${barra}`);
        console.log(` Página ${pagina + 1}/${totalPaginas}  ` +
            (pagina < totalPaginas - 1 ? '[Enter] Próxima  ' : '') +
            (pagina > 0 ? '[B] Anterior  ' : '') +
            '[Q] Voltar ao menu');
        console.log(barra);
    };
    renderPagina();
    return new Promise((resolve) => {
        readline.emitKeypressEvents(process.stdin);
        if (process.stdin.isTTY)
            process.stdin.setRawMode(true);
        const onKeypress = (_, key) => {
            if (!key)
                return;
            const tecla = key.name?.toLowerCase() ?? '';
            if (tecla === 'q' || (key.ctrl && tecla === 'c')) {
                cleanup();
                resolve();
            }
            else if ((tecla === 'return' || tecla === 'space') && pagina < totalPaginas - 1) {
                pagina++;
                renderPagina();
            }
            else if (tecla === 'b' && pagina > 0) {
                pagina--;
                renderPagina();
            }
            else if (tecla === 'return' && pagina === totalPaginas - 1) {
                // Última página + Enter → sair
                cleanup();
                resolve();
            }
        };
        const cleanup = () => {
            process.stdin.removeListener('keypress', onKeypress);
            if (process.stdin.isTTY)
                process.stdin.setRawMode(false);
            console.clear();
        };
        process.stdin.on('keypress', onKeypress);
    });
}
/**
 * Exibe texto curto (até PAGE_SIZE linhas) diretamente, sem paginação.
 * Aguarda Enter para voltar ao menu.
 */
async function mostrarResultado(texto, titulo) {
    const linhas = texto.split('\n');
    if (linhas.length > PAGE_SIZE) {
        return mostrarComPaginacao(texto, titulo);
    }
    console.clear();
    const barra = '─'.repeat(70);
    if (titulo) {
        console.log(`\n${barra}`);
        console.log(` ${titulo}`);
        console.log(barra);
    }
    console.log(texto);
    console.log(`\n${barra}`);
    // Aguarda Enter para voltar
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    await new Promise((resolve) => {
        rl.question(' Pressione Enter para voltar ao menu...', () => {
            rl.close();
            resolve();
        });
    });
    console.clear();
}
//# sourceMappingURL=pager.js.map