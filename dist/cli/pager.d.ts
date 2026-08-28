/**
 * Utilitário de exibição paginada para saídas longas no terminal.
 * Divide o texto em páginas de N linhas e navega com Enter / Q.
 */
/**
 * Exibe texto longo com paginação interativa.
 * - Enter / Espaço → próxima página
 * - Q / Ctrl+C    → sair
 */
export declare function mostrarComPaginacao(texto: string, titulo?: string): Promise<void>;
/**
 * Exibe texto curto (até PAGE_SIZE linhas) diretamente, sem paginação.
 * Aguarda Enter para voltar ao menu.
 */
export declare function mostrarResultado(texto: string, titulo?: string): Promise<void>;
//# sourceMappingURL=pager.d.ts.map