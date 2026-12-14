(function (global) {
    "use strict";

    class ErroCodeScript extends Error {
        constructor(mensagem, linha, coluna) {
            super(mensagem);
            this.name = "ErroCodeScript";
            this.linha = linha;
            this.coluna = coluna;
        }
    }

    class AnalisadorCodeScript {
        constructor(codigo) {
            this.codigo = codigo;
            this.posicao = 0;
            this.linha = 1;
            this.coluna = 1;
            this.tokens = this.tokenizar();
            this.indiceToken = 0;
        }

        tokenizar() {
            const tokens = [];

            while (this.posicao < this.codigo.length) {
                const caractere = this.codigo[this.posicao];

                if (this.ehEspaco(caractere)) {
                    this.avancarCaracter();
                    continue;
                }

                const linhaInicial = this.linha;
                const colunaInicial = this.coluna;

                if (this.ehLetra(caractere)) {
                    tokens.push({
                        tipo: "identificador",
                        valor: this.lerIdentificador(),
                        linha: linhaInicial,
                        coluna: colunaInicial
                    });
                    continue;
                }

                if (this.ehDigito(caractere)) {
                    tokens.push({
                        tipo: "numero",
                        valor: this.lerNumero(),
                        linha: linhaInicial,
                        coluna: colunaInicial
                    });
                    continue;
                }

                const tiposPontuacao = {
                    "(": "abreParentese",
                    ")": "fechaParentese",
                    "{": "abreChave",
                    "}": "fechaChave",
                    ";": "pontoVirgula"
                };

                if (tiposPontuacao[caractere]) {
                    tokens.push({
                        tipo: tiposPontuacao[caractere],
                        valor: caractere,
                        linha: linhaInicial,
                        coluna: colunaInicial
                    });
                    this.avancarCaracter();
                    continue;
                }

                throw new ErroCodeScript(
                    `Caractere "${caractere}" não é permitido.`,
                    linhaInicial,
                    colunaInicial
                );
            }

            tokens.push({
                tipo: "fim",
                valor: "",
                linha: this.linha,
                coluna: this.coluna
            });

            return tokens;
        }

        analisar() {
            const comandos = [];

            while (this.tokenAtual().tipo !== "fim") {
                comandos.push(this.analisarComando());
            }

            return comandos;
        }

        analisarComando() {
            const tokenComando = this.consumirTipo(
                "identificador",
                "Esperado o nome de um comando."
            );

            if (tokenComando.valor === "repetir") {
                return this.analisarRepeticao(tokenComando);
            }

            this.consumirTipo(
                "abreParentese",
                `Esperado "(" depois de "${tokenComando.valor}".`
            );
            this.consumirTipo(
                "fechaParentese",
                `Esperado ")" depois de "${tokenComando.valor}".`
            );

            if (this.tokenAtual().tipo === "pontoVirgula") {
                this.avancarToken();
            }

            return {
                tipo: "comando",
                nome: tokenComando.valor,
                linha: tokenComando.linha
            };
        }

        analisarRepeticao(tokenRepetir) {
            this.consumirTipo(
                "abreParentese",
                'Esperado "(" depois de "repetir".'
            );

            const tokenQuantidade = this.consumirTipo(
                "numero",
                'Esperado um número inteiro dentro de "repetir(...)".'
            );
            const quantidade = Number(tokenQuantidade.valor);

            this.consumirTipo(
                "fechaParentese",
                'Esperado ")" depois da quantidade de repetições.'
            );
            this.consumirTipo(
                "abreChave",
                'Esperado "{" antes dos comandos repetidos.'
            );

            const comandos = this.analisarBloco();

            this.consumirTipo(
                "fechaChave",
                'Esperado "}" ao final da repetição.'
            );

            if (this.tokenAtual().tipo === "pontoVirgula") {
                this.avancarToken();
            }

            if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 10) {
                throw new ErroCodeScript(
                    "A quantidade de repetições deve ser um número inteiro entre 1 e 10.",
                    tokenQuantidade.linha,
                    tokenQuantidade.coluna
                );
            }

            return {
                tipo: "repetir",
                vezes: quantidade,
                comandos,
                linha: tokenRepetir.linha
            };
        }

        analisarBloco() {
            const comandos = [];

            while (
                this.tokenAtual().tipo !== "fechaChave" &&
                this.tokenAtual().tipo !== "fim"
            ) {
                comandos.push(this.analisarComando());
            }

            if (this.tokenAtual().tipo === "fim") {
                const tokenAtual = this.tokenAtual();
                throw new ErroCodeScript(
                    'Fechamento de bloco "}" esperado.',
                    tokenAtual.linha,
                    tokenAtual.coluna
                );
            }

            return comandos;
        }

        consumirTipo(tipo, mensagem) {
            const token = this.tokenAtual();

            if (token.tipo !== tipo) {
                throw new ErroCodeScript(mensagem, token.linha, token.coluna);
            }

            this.indiceToken += 1;
            return token;
        }

        tokenAtual() {
            return this.tokens[this.indiceToken];
        }

        avancarToken() {
            this.indiceToken += 1;
        }

        lerIdentificador() {
            let identificador = "";

            while (
                this.posicao < this.codigo.length &&
                this.ehLetraOuDigito(this.codigo[this.posicao])
            ) {
                identificador += this.avancarCaracter();
            }

            return identificador;
        }

        lerNumero() {
            let numero = "";

            while (
                this.posicao < this.codigo.length &&
                this.ehDigito(this.codigo[this.posicao])
            ) {
                numero += this.avancarCaracter();
            }

            return numero;
        }

        avancarCaracter() {
            const caractere = this.codigo[this.posicao];
            this.posicao += 1;

            if (caractere === "\n") {
                this.linha += 1;
                this.coluna = 1;
            } else {
                this.coluna += 1;
            }

            return caractere;
        }

        ehEspaco(caractere) {
            return /\s/.test(caractere);
        }

        ehLetra(caractere) {
            return /[A-Za-zÀ-ÿ_]/.test(caractere);
        }

        ehDigito(caractere) {
            return /[0-9]/.test(caractere);
        }

        ehLetraOuDigito(caractere) {
            return this.ehLetra(caractere) || this.ehDigito(caractere);
        }
    }

    const comandosDisponiveis = Object.freeze([
        "atacar",
        "atacarForte",
        "andar",
        "correr",
        "carregar",
        "carregarForte",
        "bolaDeFogo",
        "jatoDeChamas",
        "lancarFlecha",
        "lancarEsfera",
        "pular",
        "machucar",
        "morrer",
        "parar"
    ]);

    function interpretar(codigo) {
        if (typeof codigo !== "string") {
            return {
                comandos: [],
                erros: [{
                    mensagem: "O código CodeScript deve ser um texto.",
                    linha: 1,
                    coluna: 1
                }]
            };
        }

        try {
            const analisador = new AnalisadorCodeScript(codigo);
            return {
                comandos: analisador.analisar(),
                erros: []
            };
        } catch (erro) {
            if (erro instanceof ErroCodeScript) {
                return {
                    comandos: [],
                    erros: [{
                        mensagem: erro.message,
                        linha: erro.linha,
                        coluna: erro.coluna
                    }]
                };
            }

            throw erro;
        }
    }

    global.CodeScript = Object.freeze({
        interpretar,
        comandosDisponiveis
    });
})(window);