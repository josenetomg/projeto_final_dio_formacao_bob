import { select, input } from '@inquirer/prompts';
import { executarComandoDesafio } from '../../commands/desafio';
import { mostrarResultado } from '../pager';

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

export async function telaDesafio(): Promise<void> {
  console.clear();
  console.log('\n🎯  GERAR DESAFIO DE CÓDIGO\n');

  const modo = await select({
    message: 'Como deseja escolher a tecnologia?',
    choices: [
      { name: '📋  Selecionar da lista', value: 'lista' },
      { name: '⌨️   Digitar tecnologia', value: 'digitar' },
    ],
  });

  let tecnologia: string;

  if (modo === 'lista') {
    tecnologia = await select({
      message: 'Selecione a tecnologia:',
      choices: TECNOLOGIAS.map((t) => ({ name: t, value: t })),
      pageSize: 10,
    });
  } else {
    tecnologia = await input({
      message: 'Nome da tecnologia:',
      validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
    });
  }

  const nivel = await select({
    message: 'Nível de dificuldade:',
    choices: NIVEIS,
  });

  const resultado = executarComandoDesafio(tecnologia.trim(), nivel);
  await mostrarResultado(resultado, `🎯 Desafio — ${tecnologia} (${nivel})`);
}
