/**
 * DIO Explorer - Sistema de Comandos Slash
 *
 * Este módulo centraliza todos os comandos slash disponíveis para interação
 * com a plataforma DIO (Digital Innovation One).
 *
 * Comandos disponíveis:
 * - /trilha <tecnologia> - Exibe plano de estudos formatado
 * - /desafio <tecnologia> [nivel] - Gera desafio de código aleatório
 * - /certificado <nome> <tecnologia> - Gera certificado de conclusão
 */
import { executarComandoTrilha } from './trilha';
import { executarComandoDesafio } from './desafio';
import { executarComandoCertificado } from './certificado';
import { executarComandoCards } from './cards';
/**
 * Interface para definição de comandos slash
 */
interface SlashCommand {
    name: string;
    description: string;
    usage: string;
    examples: string[];
    handler: (...args: string[]) => string;
}
/**
 * Registro de todos os comandos slash disponíveis
 */
export declare const slashCommands: Record<string, SlashCommand>;
/**
 * Processa um comando slash e retorna o resultado
 *
 * @param input - String completa do comando (ex: "/trilha Python")
 * @returns Resultado da execução do comando
 */
export declare function processarComando(input: string): string;
/**
 * Exporta funções individuais dos comandos
 */
export { executarComandoTrilha, executarComandoDesafio, executarComandoCertificado, executarComandoCards };
/**
 * Exporta função principal de processamento
 */
export default processarComando;
//# sourceMappingURL=index.d.ts.map