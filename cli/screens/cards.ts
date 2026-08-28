import { select, input } from '@inquirer/prompts';
import { executarComandoCards } from '../../commands/cards';
import { mostrarResultado } from '../pager';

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

export async function telaCards(): Promise<void> {
  console.clear();
  console.log('\n🃏  FLASH CARDS DE ESTUDO\n');

  const tecnologia = await select({
    message: 'Selecione a tecnologia:',
    choices: TECNOLOGIAS_COM_CARDS,
  });

  const acao = await select({
    message: `O que deseja fazer com os cards de ${tecnologia}?`,
    choices: ACOES,
  });

  let categoria: string | undefined;

  if (acao === 'filtrar') {
    // Primeiro mostra as categorias disponíveis
    const listaCategs = executarComandoCards(tecnologia, 'categorias');
    await mostrarResultado(listaCategs, `📂 Categorias — ${tecnologia}`);

    // Depois pede a categoria
    categoria = await input({
      message: 'Digite o nome da categoria:',
      validate: (v) => v.trim().length > 0 || 'Por favor informe uma categoria.',
    });
  } else if (acao === 'categorias') {
    categoria = 'categorias';
  }
  // acao === 'todos' → categoria undefined

  const resultado = executarComandoCards(tecnologia, categoria);
  const titulo = categoria && categoria !== 'categorias'
    ? `🃏 Flash Cards — ${tecnologia} › ${categoria}`
    : `🃏 Flash Cards — ${tecnologia}`;

  await mostrarResultado(resultado, titulo);
}
