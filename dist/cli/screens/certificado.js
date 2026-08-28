"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.telaCertificado = telaCertificado;
const prompts_1 = require("@inquirer/prompts");
const certificado_1 = require("../../commands/certificado");
const pager_1 = require("../pager");
const TECNOLOGIAS = [
    'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js',
    'Node.js', 'DevOps', 'AWS', 'Azure', 'Kotlin', 'Swift', 'Flutter', 'Go',
    'Rust', 'PHP', 'Ruby', 'C#', 'Data Science', 'Blockchain',
];
async function telaCertificado() {
    console.clear();
    console.log('\n🎓  GERAR CERTIFICADO DE CONCLUSÃO\n');
    const nome = await (0, prompts_1.input)({
        message: 'Seu nome completo:',
        validate: (v) => v.trim().length >= 3 || 'Nome deve ter pelo menos 3 caracteres.',
    });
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
            message: 'Selecione a tecnologia/trilha:',
            choices: TECNOLOGIAS.map((t) => ({ name: t, value: t })),
            pageSize: 12,
        });
    }
    else {
        tecnologia = await (0, prompts_1.input)({
            message: 'Nome da tecnologia/trilha:',
            validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
        });
    }
    const resultado = (0, certificado_1.executarComandoCertificado)(nome.trim(), tecnologia.trim());
    await (0, pager_1.mostrarResultado)(resultado, `🎓 Certificado — ${nome}`);
}
//# sourceMappingURL=certificado.js.map