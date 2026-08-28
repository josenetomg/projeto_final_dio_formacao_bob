/**
 * Serviços do DIO Explorer - Implementações locais
 */
/**
 * Busca trilhas por tecnologia
 */
export declare function buscarTrilhaPorTecnologia(tecnologia: string): string;
/**
 * Gera um desafio de código
 */
export declare function gerarDesafio(tecnologia: string, nivel?: string): string;
/**
 * Gera um certificado de conclusão
 */
export declare function gerarCertificado(nomeUsuario: string, tecnologia: string): string;
/**
 * Consulta flash cards existentes para uma tecnologia/categoria.
 * Implementação autossuficiente — não depende de módulo externo compilado.
 */
export declare function consultarFlashCards(tecnologia: string, categoria?: string): string;
/**
 * Monta um prompt estruturado para o Bob gerar novos flash cards.
 * Retorna o prompt em texto — o Bob o processa e produz os cards em JSON.
 */
export declare function montarPromptGeracaoCards(tecnologia: string, categoria: string, quantidade: number, dificuldade: string): string;
//# sourceMappingURL=services.d.ts.map