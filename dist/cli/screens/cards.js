"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.telaCards = telaCards;
const prompts_1 = require("@inquirer/prompts");
const cards_1 = require("../../commands/cards");
const pager_1 = require("../pager");
const TECNOLOGIAS_COM_CARDS = [
    { name: '🐍  Python  (6 cards | 5 categorias)', value: 'Python' },
    { name: '☕  Java    (6 cards | 4 categorias)', value: 'Java' },
    { name: '🌐  JavaScript (6 cards | 3 categorias)', value: 'JavaScript' },
    { name: '⚛️   React   (6 cards | 4 categorias)', value: 'React' },
];
const ACOES = [
    { name: '📇  Todos os cards da tecnologia', value: 'todos' },
    { name: '📂  Ver categorias disponíveis', value: 'categorias' },
    { name: '🔍  Filtrar por categoria', value: 'filtrar' },
];
async function telaCards() {
    console.clear();
    console.log('\n🃏  FLASH CARDS DE ESTUDO\n');
    const tecnologia = await (0, prompts_1.select)({
        message: 'Selecione a tecnologia:',
        choices: TECNOLOGIAS_COM_CARDS,
    });
    const acao = await (0, prompts_1.select)({
        message: `O que deseja fazer com os cards de ${tecnologia}?`,
        choices: ACOES,
    });
    let categoria;
    if (acao === 'filtrar') {
        // Primeiro mostra as categorias disponíveis
        const listaCategs = (0, cards_1.executarComandoCards)(tecnologia, 'categorias');
        await (0, pager_1.mostrarResultado)(listaCategs, `📂 Categorias — ${tecnologia}`);
        // Depois pede a categoria
        categoria = await (0, prompts_1.input)({
            message: 'Digite o nome da categoria:',
            validate: (v) => v.trim().length > 0 || 'Por favor informe uma categoria.',
        });
    }
    else if (acao === 'categorias') {
        categoria = 'categorias';
    }
    // acao === 'todos' → categoria undefined
    const resultado = (0, cards_1.executarComandoCards)(tecnologia, categoria);
    const titulo = categoria && categoria !== 'categorias'
        ? `🃏 Flash Cards — ${tecnologia} › ${categoria}`
        : `🃏 Flash Cards — ${tecnologia}`;
    await (0, pager_1.mostrarResultado)(resultado, titulo);
}
//# sourceMappingURL=cards.js.map