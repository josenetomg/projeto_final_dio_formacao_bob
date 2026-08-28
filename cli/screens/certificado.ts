import { select, input } from '@inquirer/prompts';
import { executarComandoCertificado } from '../../commands/certificado';
import { mostrarResultado } from '../pager';

const TECNOLOGIAS = [
  'Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js',
  'Node.js', 'DevOps', 'AWS', 'Azure', 'Kotlin', 'Swift', 'Flutter', 'Go',
  'Rust', 'PHP', 'Ruby', 'C#', 'Data Science', 'Blockchain',
];

export async function telaCertificado(): Promise<void> {
  console.clear();
  console.log('\n🎓  GERAR CERTIFICADO DE CONCLUSÃO\n');

  const nome = await input({
    message: 'Seu nome completo:',
    validate: (v) => v.trim().length >= 3 || 'Nome deve ter pelo menos 3 caracteres.',
  });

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
      message: 'Selecione a tecnologia/trilha:',
      choices: TECNOLOGIAS.map((t) => ({ name: t, value: t })),
      pageSize: 12,
    });
  } else {
    tecnologia = await input({
      message: 'Nome da tecnologia/trilha:',
      validate: (v) => v.trim().length > 0 || 'Por favor informe uma tecnologia.',
    });
  }

  const resultado = executarComandoCertificado(nome.trim(), tecnologia.trim());
  await mostrarResultado(resultado, `🎓 Certificado — ${nome}`);
}
