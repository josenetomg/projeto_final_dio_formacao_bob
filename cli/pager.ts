/**
 * Utilitário de exibição paginada para saídas longas no terminal.
 * Divide o texto em páginas de N linhas e navega com Enter / Q.
 */

import * as readline from 'readline';

const PAGE_SIZE = 30; // linhas por página

/**
 * Exibe texto longo com paginação interativa.
 * - Enter / Espaço → próxima página
 * - Q / Ctrl+C    → sair
 */
export async function mostrarComPaginacao(texto: string, titulo?: string): Promise<void> {
  const linhas = texto.split('\n');
  const totalPaginas = Math.ceil(linhas.length / PAGE_SIZE);
  let pagina = 0;

  const renderPagina = () => {
    console.clear();

    // Cabeçalho
    const barra = '─'.repeat(70);
    if (titulo) {
      console.log(`\n${barra}`);
      console.log(` ${titulo}`);
      console.log(barra);
    }

    // Conteúdo da página
    const inicio = pagina * PAGE_SIZE;
    const fim = Math.min(inicio + PAGE_SIZE, linhas.length);
    console.log(linhas.slice(inicio, fim).join('\n'));

    // Rodapé de navegação
    console.log(`\n${barra}`);
    console.log(
      ` Página ${pagina + 1}/${totalPaginas}  ` +
      (pagina < totalPaginas - 1 ? '[Enter] Próxima  ' : '') +
      (pagina > 0 ? '[B] Anterior  ' : '') +
      '[Q] Voltar ao menu'
    );
    console.log(barra);
  };

  renderPagina();

  return new Promise((resolve) => {
    readline.emitKeypressEvents(process.stdin);
    if (process.stdin.isTTY) process.stdin.setRawMode(true);

    const onKeypress = (_: unknown, key: readline.Key) => {
      if (!key) return;

      const tecla = key.name?.toLowerCase() ?? '';

      if (tecla === 'q' || (key.ctrl && tecla === 'c')) {
        cleanup();
        resolve();
      } else if ((tecla === 'return' || tecla === 'space') && pagina < totalPaginas - 1) {
        pagina++;
        renderPagina();
      } else if (tecla === 'b' && pagina > 0) {
        pagina--;
        renderPagina();
      } else if (tecla === 'return' && pagina === totalPaginas - 1) {
        // Última página + Enter → sair
        cleanup();
        resolve();
      }
    };

    const cleanup = () => {
      process.stdin.removeListener('keypress', onKeypress);
      if (process.stdin.isTTY) process.stdin.setRawMode(false);
      console.clear();
    };

    process.stdin.on('keypress', onKeypress);
  });
}

/**
 * Exibe texto curto (até PAGE_SIZE linhas) diretamente, sem paginação.
 * Aguarda Enter para voltar ao menu.
 */
export async function mostrarResultado(texto: string, titulo?: string): Promise<void> {
  const linhas = texto.split('\n');

  if (linhas.length > PAGE_SIZE) {
    return mostrarComPaginacao(texto, titulo);
  }

  console.clear();
  const barra = '─'.repeat(70);

  if (titulo) {
    console.log(`\n${barra}`);
    console.log(` ${titulo}`);
    console.log(barra);
  }

  console.log(texto);
  console.log(`\n${barra}`);

  // Aguarda Enter para voltar
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  await new Promise<void>((resolve) => {
    rl.question(' Pressione Enter para voltar ao menu...', () => {
      rl.close();
      resolve();
    });
  });

  console.clear();
}
