"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.telaTrilha = telaTrilha;
const prompts_1 = require("@inquirer/prompts");
const trilha_1 = require("../../commands/trilha");
const pager_1 = require("../pager");
const TECNOLOGIAS = [
    'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js',
    'Node.js', 'DevOps', 'AWS', 'Azure', 'Kotlin', 'Swift', 'Flutter', 'Go',
    'Rust', 'PHP', 'Ruby', 'C#', 'Data Science', 'Blockchain',
];
async function telaTrilha() {
    console.clear();
    console.log('\n📚  EXPLORAR TRILHA DE ESTUDOS\n');
    const modo = await (0, prompts_1.select)({
        message: 'Como deseja buscar a trilha?',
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
            pageSize: 12,
        });
    }
    else {
        tecnologia = await (0, prompts_1.input)({
            message: 'Nome da tecnologia:',
            validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
        });
    }
    const resultado = (0, trilha_1.executarComandoTrilha)(tecnologia.trim());
    await (0, pager_1.mostrarResultado)(resultado, `📚 Trilha — ${tecnologia}`);
}
//# sourceMappingURL=trilha.js.map