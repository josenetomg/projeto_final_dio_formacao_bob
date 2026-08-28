"use strict";
/**
 * DIO Explorer — Interface CLI Interativa
 *
 * Menu principal com navegação por setas (↑↓).
 * Requer: npm install @inquirer/prompts
 * Execução: npm run cli  |  ts-node cli/index.ts
 */
Object.defineProperty(exports, "__esModule", { value: true });
const prompts_1 = require("@inquirer/prompts");
const trilha_1 = require("./screens/trilha");
const desafio_1 = require("./screens/desafio");
const certificado_1 = require("./screens/certificado");
const cards_1 = require("./screens/cards");
const BANNER = `
╔══════════════════════════════════════════════════════════════════════╗
║           🚀  DIO EXPLORER — Interface Interativa CLI               ║
║         Explore trilhas, desafios, certificados e flash cards        ║
╚══════════════════════════════════════════════════════════════════════╝
`;
const OPCOES_MENU = [
    {
        name: '📚  Explorar Trilha de Estudos       — /trilha <tecnologia>',
        value: 'trilha',
    },
    {
        name: '🎯  Gerar Desafio de Código          — /desafio <tecnologia> <nível>',
        value: 'desafio',
    },
    {
        name: '🎓  Gerar Certificado de Conclusão   — /certificado <nome> <tecnologia>',
        value: 'certificado',
    },
    {
        name: '🃏  Flash Cards de Estudo            — /cards <tecnologia>',
        value: 'cards',
    },
    {
        name: '─────────────────────────────────────────────────────────────',
        value: 'separador',
        disabled: true,
    },
    {
        name: '🚪  Sair',
        value: 'sair',
    },
];
async function menuPrincipal() {
    console.clear();
    console.log(BANNER);
    return (0, prompts_1.select)({
        message: 'Selecione uma opção:',
        choices: OPCOES_MENU,
        pageSize: 8,
    });
}
async function main() {
    // eslint-disable-next-line no-constant-condition
    while (true) {
        const opcao = await menuPrincipal();
        switch (opcao) {
            case 'trilha':
                await (0, trilha_1.telaTrilha)();
                break;
            case 'desafio':
                await (0, desafio_1.telaDesafio)();
                break;
            case 'certificado':
                await (0, certificado_1.telaCertificado)();
                break;
            case 'cards':
                await (0, cards_1.telaCards)();
                break;
            case 'sair':
                console.clear();
                console.log('\n👋  Até logo! Continue aprendendo na DIO.\n');
                process.exit(0);
        }
    }
}
main().catch((err) => {
    // ExitPromptError é lançado quando o usuário pressiona Ctrl+C no @inquirer/prompts
    if (err?.name === 'ExitPromptError' || err?.code === 'ERR_USE_AFTER_CLOSE') {
        console.log('\n\n👋  Até logo!\n');
        process.exit(0);
    }
    console.error('Erro inesperado:', err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map