/**
 * DIO Explorer — Interface CLI Interativa
 *
 * Menu principal com navegação por setas (↑↓).
 * Requer: npm install @inquirer/prompts
 * Execução: npm run cli  |  ts-node cli/index.ts
 */

import { select } from '@inquirer/prompts';
import { telaTrilha } from './screens/trilha';
import { telaDesafio } from './screens/desafio';
import { telaCertificado } from './screens/certificado';
import { telaCards } from './screens/cards';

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

async function menuPrincipal(): Promise<'trilha' | 'desafio' | 'certificado' | 'cards' | 'sair'> {
  console.clear();
  console.log(BANNER);

  return select({
    message: 'Selecione uma opção:',
    choices: OPCOES_MENU,
    pageSize: 8,
  }) as Promise<'trilha' | 'desafio' | 'certificado' | 'cards' | 'sair'>;
}

async function main(): Promise<void> {
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const opcao = await menuPrincipal();

    switch (opcao) {
      case 'trilha':
        await telaTrilha();
        break;

      case 'desafio':
        await telaDesafio();
        break;

      case 'certificado':
        await telaCertificado();
        break;

      case 'cards':
        await telaCards();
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
