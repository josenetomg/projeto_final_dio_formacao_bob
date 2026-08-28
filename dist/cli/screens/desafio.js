"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.telaDesafio = telaDesafio;
const prompts_1 = require("@inquirer/prompts");
const desafio_1 = require("../../commands/desafio");
const pager_1 = require("../pager");
const TECNOLOGIAS = [
    'Python', 'Java', 'JavaScript', 'React', 'Angular', 'Node.js',
    'DevOps', 'AWS', 'Kotlin', 'Swift', 'Flutter', 'Go', 'Rust', 'PHP', 'Ruby', 'C#',
];
const NIVEIS = [
    { name: '🟢  Básico', value: 'Básico' },
    { name: '🟡  Intermediário', value: 'Intermediário' },
    { name: '🔴  Avançado', value: 'Avançado' },
    { name: '🎲  Aleatório (qualquer nível)', value: 'todos' },
];
async function telaDesafio() {
    console.clear();
    console.log('\n🎯  GERAR DESAFIO DE CÓDIGO\n');
    const modo = await (0, prompts_1.select)({
        message: 'Como deseja escolher a tecnologia?',
        choices: [
            { name: '📋  Selecionar da lista', value: 'lista' },
            { name: '⌨️   Digitar tecnologia', value: 'digitar' },
        ],
    });
    let tecnologia;
    if (modo === 'lista') {
        tecnologia = await (0, prompts_1.select)({
            message: 'Selecione a tecnologia:',
            choices: TECNOLOGIAS.map((t) => ({ name: t, value: t })),
            pageSize: 10,
        });
    }
    else {
        tecnologia = await (0, prompts_1.input)({
            message: 'Nome da tecnologia:',
            validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
        });
    }
    const nivel = await (0, prompts_1.select)({
        message: 'Nível de dificuldade:',
        choices: NIVEIS,
    });
    const resultado = (0, desafio_1.executarComandoDesafio)(tecnologia.trim(), nivel);
    await (0, pager_1.mostrarResultado)(resultado, `🎯 Desafio — ${tecnologia} (${nivel})`);
}
//# sourceMappingURL=desafio.js.map