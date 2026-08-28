import { select, input } from '@inquirer/prompts';
import { executarComandoTrilha } from '../../commands/trilha';
import { mostrarResultado } from '../pager';

const TECNOLOGIAS = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js',
  'Node.js', 'DevOps', 'AWS', 'Azure', 'Kotlin', 'Swift', 'Flutter', 'Go',
  'Rust', 'PHP', 'Ruby', 'C#', 'Data Science', 'Blockchain',
];

export async function telaTrilha(): Promise<void> {
  console.clear();
  console.log('\n📚  EXPLORAR TRILHA DE ESTUDOS\n');

  const modo = await select({
    message: 'Como deseja buscar a trilha?',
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
      pageSize: 12,
    });
  } else {
    tecnologia = await input({
      message: 'Nome da tecnologia:',
      validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
    });
  }

  const resultado = executarComandoTrilha(tecnologia.trim());
  await mostrarResultado(resultado, `📚 Trilha — ${tecnologia}`);
}
