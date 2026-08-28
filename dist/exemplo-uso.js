"use strict";
/**
 * Exemplo de Uso - DIO Explorer
 *
 * Este arquivo demonstra como utilizar os comandos slash do DIO Explorer
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const commands_1 = __importStar(require("./commands"));
console.log('='.repeat(80));
console.log('🚀 DIO EXPLORER - EXEMPLOS DE USO');
console.log('='.repeat(80));
console.log();
// ============================================================================
// EXEMPLO 1: Comando /help
// ============================================================================
console.log('📚 EXEMPLO 1: Comando /help');
console.log('-'.repeat(80));
const help = (0, commands_1.default)('/help');
console.log(help);
console.log();
console.log();
// ============================================================================
// EXEMPLO 2: Comando /trilha
// ============================================================================
console.log('📚 EXEMPLO 2: Comando /trilha Python');
console.log('-'.repeat(80));
const trilhaPython = (0, commands_1.default)('/trilha Python');
console.log(trilhaPython);
console.log();
console.log();
// ============================================================================
// EXEMPLO 3: Comando /trilha com tecnologia diferente
// ============================================================================
console.log('📚 EXEMPLO 3: Comando /trilha JavaScript');
console.log('-'.repeat(80));
const trilhaJS = (0, commands_1.default)('/trilha JavaScript');
console.log(trilhaJS);
console.log();
console.log();
// ============================================================================
// EXEMPLO 4: Comando /desafio básico
// ============================================================================
console.log('🎯 EXEMPLO 4: Comando /desafio Python');
console.log('-'.repeat(80));
const desafioPython = (0, commands_1.default)('/desafio Python');
console.log(desafioPython);
console.log();
console.log();
// ============================================================================
// EXEMPLO 5: Comando /desafio com nível específico
// ============================================================================
console.log('🎯 EXEMPLO 5: Comando /desafio JavaScript Intermediário');
console.log('-'.repeat(80));
const desafioJS = (0, commands_1.default)('/desafio JavaScript Intermediário');
console.log(desafioJS);
console.log();
console.log();
// ============================================================================
// EXEMPLO 6: Comando /certificado
// ============================================================================
console.log('🎓 EXEMPLO 6: Comando /certificado');
console.log('-'.repeat(80));
const certificado = (0, commands_1.default)('/certificado "João Silva" "Python"');
console.log(certificado);
console.log();
console.log();
// ============================================================================
// EXEMPLO 7: Usando funções individuais
// ============================================================================
console.log('🔧 EXEMPLO 7: Usando funções individuais');
console.log('-'.repeat(80));
console.log('7.1 - executarComandoTrilha("React")');
const trilhaReact = (0, commands_1.executarComandoTrilha)('React');
console.log(trilhaReact.substring(0, 500) + '...\n');
console.log('7.2 - executarComandoDesafio("Java", "Avançado")');
const desafioJava = (0, commands_1.executarComandoDesafio)('Java', 'Avançado');
console.log(desafioJava.substring(0, 500) + '...\n');
console.log('7.3 - executarComandoCertificado("Maria Santos", "JavaScript")');
const certJS = (0, commands_1.executarComandoCertificado)('Maria Santos', 'JavaScript');
console.log(certJS.substring(0, 500) + '...\n');
console.log();
console.log();
// ============================================================================
// EXEMPLO 8: Tratamento de erros
// ============================================================================
console.log('❌ EXEMPLO 8: Tratamento de erros');
console.log('-'.repeat(80));
console.log('8.1 - Comando inválido');
const erroComando = (0, commands_1.default)('/comandoInvalido');
console.log(erroComando);
console.log();
console.log('8.2 - Tecnologia não encontrada');
const erroTecnologia = (0, commands_1.default)('/trilha TecnologiaInexistente');
console.log(erroTecnologia);
console.log();
console.log('8.3 - Parâmetros faltando');
const erroParametros = (0, commands_1.default)('/certificado');
console.log(erroParametros);
console.log();
console.log();
console.log('='.repeat(80));
console.log('✅ EXEMPLOS CONCLUÍDOS!');
console.log('='.repeat(80));
// ============================================================================
// EXEMPLO 9: Casos de uso práticos
// ============================================================================
console.log();
console.log('💡 CASOS DE USO PRÁTICOS');
console.log('='.repeat(80));
console.log();
console.log('Caso 1: Estudante quer aprender Python');
console.log('Passo 1: Ver trilha disponível');
const caso1Passo1 = (0, commands_1.default)('/trilha Python');
console.log('✓ Trilha encontrada\n');
console.log('Passo 2: Gerar desafio para praticar');
const caso1Passo2 = (0, commands_1.default)('/desafio Python Básico');
console.log('✓ Desafio gerado\n');
console.log('Passo 3: Após completar, gerar certificado');
const caso1Passo3 = (0, commands_1.default)('/certificado "Ana Costa" "Python"');
console.log('✓ Certificado emitido\n');
console.log();
console.log('Caso 2: Desenvolvedor quer se especializar em React');
console.log('Passo 1: Explorar trilha de React');
const caso2Passo1 = (0, commands_1.default)('/trilha React');
console.log('✓ Trilha encontrada\n');
console.log('Passo 2: Desafio intermediário');
const caso2Passo2 = (0, commands_1.default)('/desafio React Intermediário');
console.log('✓ Desafio gerado\n');
console.log();
console.log('Caso 3: Profissional buscando certificação em DevOps');
console.log('Passo 1: Ver trilha DevOps');
const caso3Passo1 = (0, commands_1.default)('/trilha DevOps');
console.log('✓ Trilha encontrada\n');
console.log('Passo 2: Desafio avançado');
const caso3Passo2 = (0, commands_1.default)('/desafio DevOps Avançado');
console.log('✓ Desafio gerado\n');
console.log('Passo 3: Certificado de conclusão');
const caso3Passo3 = (0, commands_1.default)('/certificado "Carlos Mendes" "DevOps"');
console.log('✓ Certificado emitido\n');
console.log();
console.log('='.repeat(80));
console.log('🎉 TODOS OS EXEMPLOS FORAM EXECUTADOS COM SUCESSO!');
console.log('='.repeat(80));
console.log();
console.log('📝 Próximos passos:');
console.log('1. Explore os comandos disponíveis com /help');
console.log('2. Escolha uma trilha com /trilha <tecnologia>');
console.log('3. Pratique com /desafio <tecnologia> [nivel]');
console.log('4. Conquiste seu certificado com /certificado "<nome>" "<tecnologia>"');
console.log();
console.log('🚀 Boa jornada de aprendizado!');
// Made with Bob
//# sourceMappingURL=exemplo-uso.js.map