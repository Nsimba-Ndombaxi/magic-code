(function () {
    "use strict";

    class JogoMagicCode {
        constructor() {
            this.editor = document.getElementById("editorCodeScript");
            this.botaoExecutar = document.getElementById("botaoExecutar");
            this.botaoLimpar = document.getElementById("botaoLimpar");
            this.saida = document.getElementById("saidaCodigo");
            this.cenario = document.getElementById("cenarioJogo");
            this.personagem = document.getElementById("personagem");
            this.spritePersonagem = document.getElementById("spritePersonagem");
            this.projetilPersonagem =
                document.getElementById("projetilPersonagem");
            this.estadoPersonagem = document.getElementById("estadoPersonagem");
            this.mensagemCenario = document.getElementById("mensagemCenario");
            this.seletorPersonagem =
                document.getElementById("seletorPersonagem");
            this.tituloJogo = document.getElementById("tituloJogo");
            this.interpretador = window.CodeScript;
            this.executando = false;
            this.deslocamentoCenarioAtual = 0;
            this.limiteDeslocamentoCenario = 360;
            this.animacaoAtualId = null;
            this.temporizadorMensagem = null;
            this.personagemAtual = "fireWizard";

            this.configuracoesPersonagens = {
                fireWizard: {
                    nome: "Fire-Wizard",
                    escala: 1.35,
                    comandos: [
                        "atacar",
                        "atacarForte",
                        "andar",
                        "correr",
                        "carregar",
                        "bolaDeFogo",
                        "jatoDeChamas",
                        "pular",
                        "machucar",
                        "morrer",
                        "parar"
                    ],
                    animacoes: {
                        parado: this.criarAnimacao(
                            "Idle.png", 128, 128, 896, 7, 840
                        ),
                        andar: this.criarAnimacao(
                            "Walk.png", 128, 128, 768, 6, 900
                        ),
                        correr: this.criarAnimacao(
                            "Run.png", 128, 128, 1024, 8, 720
                        ),
                        ataque1: this.criarAnimacao(
                            "Attack_1.png", 128, 128, 512, 4, 560
                        ),
                        ataque2: this.criarAnimacao(
                            "Attack_2.png", 128, 128, 512, 4, 560
                        ),
                        bolaDeFogo: this.criarAnimacao(
                            "Fireball.png", 128, 128, 1024, 8, 900
                        ),
                        jatoDeChamas: this.criarAnimacao(
                            "Flame_jet.png", 128, 128, 1792, 14, 1100
                        ),
                        machucar: this.criarAnimacao(
                            "Hurt.png", 128, 128, 384, 3, 420
                        ),
                        pular: this.criarAnimacao(
                            "Jump.png", 128, 128, 1152, 9, 900
                        ),
                        morrer: this.criarAnimacao(
                            "Dead.png", 128, 128, 768, 6, 720
                        )
                    }
                },
                wandererMagican: {
                    nome: "Wanderer-Magican",
                    escala: 1.35,
                    comandos: [
                        "atacar",
                        "atacarForte",
                        "andar",
                        "correr",
                        "carregar",
                        "carregarForte",
                        "lancarFlecha",
                        "lancarEsfera",
                        "pular",
                        "machucar",
                        "morrer",
                        "parar"
                    ],
                    animacoes: {
                        parado: this.criarAnimacao(
                            "Idle.png", 128, 128, 1024, 8, 840,
                            1, "Wanderer-Magican"
                        ),
                        andar: this.criarAnimacao(
                            "Walk.png", 128, 128, 896, 7, 900,
                            1, "Wanderer-Magican"
                        ),
                        correr: this.criarAnimacao(
                            "Run.png", 128, 128, 1024, 8, 720,
                            1, "Wanderer-Magican"
                        ),
                        ataque1: this.criarAnimacao(
                            "Attack_1.png", 128, 128, 896, 7, 700,
                            1, "Wanderer-Magican"
                        ),
                        ataque2: this.criarAnimacao(
                            "Attack_2.png", 128, 128, 1152, 9, 900,
                            1, "Wanderer-Magican"
                        ),
                        carregar: this.criarAnimacao(
                            "Charge_1.png", 144, 128, 576, 4, 720,
                            1, "Wanderer-Magican"
                        ),
                        carregarForte: this.criarAnimacao(
                            "Charge_2.png", 128, 128, 384, 3, 720,
                            1, "Wanderer-Magican"
                        ),
                        lancarFlecha: this.criarAnimacao(
                            "Magic_arrow.png", 128, 128, 768, 6, 720,
                            1, "Wanderer-Magican"
                        ),
                        lancarEsfera: this.criarAnimacao(
                            "Magic_sphere.png", 128, 128, 2048, 16, 1000,
                            1, "Wanderer-Magican"
                        ),
                        pular: this.criarAnimacao(
                            "Jump.png", 128, 128, 1024, 8, 900,
                            1, "Wanderer-Magican"
                        ),
                        machucar: this.criarAnimacao(
                            "Hurt.png", 128, 128, 512, 4, 420,
                            1, "Wanderer-Magican"
                        ),
                        morrer: this.criarAnimacao(
                            "Dead.png", 128, 128, 512, 4, 720,
                            1, "Wanderer-Magican"
                        )
                    }
                }
            };

            this.configuracaoPersonagem =
                this.configuracoesPersonagens[this.personagemAtual];
            this.animacoes = this.configuracaoPersonagem.animacoes;

            this.acoesComandos = {
                atacar: {
                    executar: this.executarAtacar.bind(this),
                    descricao: "realizou o ataque.",
                    estado: "Atacando"
                },
                atacarForte: {
                    executar: this.executarAtacarForte.bind(this),
                    descricao: "realizou o ataque forte.",
                    estado: "Ataque forte"
                },
                andar: {
                    executar: this.executarAndar.bind(this),
                    descricao: "terminou de andar.",
                    estado: "Andando"
                },
                correr: {
                    executar: this.executarCorrer.bind(this),
                    descricao: "terminou de correr.",
                    estado: "Correndo"
                },
                carregar: {
                    executar: this.executarCarregar.bind(this),
                    descricao: "terminou de carregar.",
                    estado: "Carregando"
                },
                carregarForte: {
                    executar: this.executarCarregarForte.bind(this),
                    descricao: "terminou de carregar com intensidade.",
                    estado: "Carga forte"
                },
                bolaDeFogo: {
                    executar: this.executarBolaDeFogo.bind(this),
                    descricao: "lançou uma bola de fogo.",
                    estado: "Bola de fogo"
                },
                jatoDeChamas: {
                    executar: this.executarJatoDeChamas.bind(this),
                    descricao: "lançou um jato de chamas.",
                    estado: "Jato de chamas"
                },
                lancarFlecha: {
                    executar: this.executarLancarFlecha.bind(this),
                    descricao: "lançou uma flecha mágica.",
                    estado: "Flecha mágica"
                },
                lancarEsfera: {
                    executar: this.executarLancarEsfera.bind(this),
                    descricao: "lançou uma esfera mágica.",
                    estado: "Esfera mágica"
                },
                pular: {
                    executar: this.executarPular.bind(this),
                    descricao: "terminou o salto.",
                    estado: "Pulando"
                },
                machucar: {
                    executar: this.executarMachucar.bind(this),
                    descricao: "mostrou a animação de dano.",
                    estado: "Machucado"
                },
                morrer: {
                    executar: this.executarMorrer.bind(this),
                    descricao: "mostrou a animação de morte.",
                    estado: "Morto"
                },
                parar: {
                    executar: this.executarParar.bind(this),
                    descricao: "voltou ao estado normal.",
                    estado: "Pronto"
                }
            };
        }

        criarAnimacao(
            ficheiro,
            larguraQuadro,
            alturaQuadro,
            larguraFolha,
            quadros,
            duracao,
            escala = 1,
            pasta = "Fire-Wizard"
        ) {
            return {
                imagem: `./public/sprite/${pasta}/${ficheiro}`,
                larguraQuadro,
                alturaQuadro,
                larguraFolha,
                quadros,
                duracao,
                escala
            };
        }

        iniciar() {
            if (!this.elementosExistem()) {
                console.error("Elementos principais do Magic Code não foram encontrados.");
                return;
            }

            this.configurarEventos();
            this.iniciarPersonagem();

            if (!this.interpretador) {
                this.botaoExecutar.disabled = true;
                this.adicionarMensagem(
                    "O interpretador CodeScript não foi carregado.",
                    "erro"
                );
                return;
            }

            this.adicionarMensagem(
                "Pronto para executar comandos CodeScript.",
                "info"
            );
        }

        elementosExistem() {
            return Boolean(
                this.editor &&
                this.botaoExecutar &&
                this.botaoLimpar &&
                this.saida &&
                this.cenario &&
                this.personagem &&
                this.spritePersonagem &&
                this.projetilPersonagem &&
                this.estadoPersonagem &&
                this.mensagemCenario &&
                this.seletorPersonagem &&
                this.tituloJogo
            );
        }

        configurarEventos() {
            this.botaoExecutar.addEventListener("click", () => {
                this.executarCodigo();
            });

            this.botaoLimpar.addEventListener("click", () => {
                this.limparTudo();
            });

            this.seletorPersonagem.addEventListener("change", () => {
                this.trocarPersonagem(this.seletorPersonagem.value);
            });

            this.editor.addEventListener("keydown", (evento) => {
                if (evento.ctrlKey && evento.key === "Enter") {
                    evento.preventDefault();
                    this.executarCodigo();
                }
            });
        }

        iniciarPersonagem() {
            this.cancelarAnimacao();
            this.deslocamentoCenarioAtual = 0;
            this.cenario.style.setProperty(
                "--deslocamento-cenario",
                "0px"
            );
            this.ocultarProjetilPersonagem();
            this.iniciarParado();
            this.atualizarEstado("Pronto");
        }

        trocarPersonagem(personagem) {
            if (
                this.executando ||
                !this.configuracoesPersonagens[personagem]
            ) {
                return;
            }

            this.personagemAtual = personagem;
            this.configuracaoPersonagem =
                this.configuracoesPersonagens[personagem];
            this.animacoes = this.configuracaoPersonagem.animacoes;
            this.tituloJogo.textContent =
                this.configuracaoPersonagem.nome;
            this.spritePersonagem.setAttribute(
                "aria-label",
                this.configuracaoPersonagem.nome
            );
            this.iniciarPersonagem();
            this.adicionarMensagem(
                `Personagem alterado para ${this.configuracaoPersonagem.nome}.`,
                "info"
            );
        }

        async executarCodigo() {
            if (this.executando) {
                return;
            }

            if (!this.interpretador) {
                this.adicionarMensagem(
                    "O interpretador CodeScript não está disponível.",
                    "erro"
                );
                this.atualizarEstado("Erro");
                return;
            }

            let resultado;

            try {
                resultado = this.interpretador.interpretar(this.editor.value);
            } catch (erro) {
                console.error(erro);
                this.adicionarMensagem(
                    `Erro ao interpretar o código: ${erro.message}`,
                    "erro"
                );
                this.atualizarEstado("Erro");
                return;
            }

            if (resultado.erros.length > 0) {
                resultado.erros.forEach((erro) => {
                    this.adicionarMensagem(
                        `Erro de sintaxe na linha ${erro.linha}, coluna ${erro.coluna}: ${erro.mensagem}`,
                        "erro"
                    );
                });
                this.atualizarEstado("Código inválido");
                return;
            }

            if (resultado.comandos.length === 0) {
                this.adicionarMensagem(
                    "Nenhum comando foi encontrado.",
                    "erro"
                );
                this.atualizarEstado("Sem comandos");
                return;
            }

            this.executando = true;
            this.botaoExecutar.disabled = true;
            this.botaoLimpar.disabled = true;
            this.editor.disabled = true;
            this.seletorPersonagem.disabled = true;
            this.cenario.setAttribute("aria-busy", "true");
            this.adicionarMensagem("Execução iniciada.", "info");

            try {
                await this.executarLista(resultado.comandos);
                this.adicionarMensagem("Execução concluída.", "sucesso");
                this.atualizarEstado("Pronto");
            } catch (erro) {
                console.error(erro);
                this.adicionarMensagem(
                    `Erro inesperado durante a execução: ${erro.message}`,
                    "erro"
                );
                this.atualizarEstado("Erro");
            } finally {
                this.executando = false;
                this.botaoExecutar.disabled = false;
                this.botaoLimpar.disabled = false;
                this.editor.disabled = false;
                this.seletorPersonagem.disabled = false;
                this.cenario.setAttribute("aria-busy", "false");
            }
        }

        async executarLista(comandos) {
            for (const comando of comandos) {
                if (comando.tipo === "repetir") {
                    this.adicionarMensagem(
                        `Repetição iniciada: ${comando.vezes} vez(es).`,
                        "info"
                    );

                    for (let indice = 0; indice < comando.vezes; indice += 1) {
                        this.adicionarMensagem(
                            `Repetição ${indice + 1} de ${comando.vezes}.`,
                            "comando"
                        );
                        await this.executarLista(comando.comandos);
                    }
                    continue;
                }

                await this.executarAcao(comando.nome);
            }
        }

        async executarAcao(nome) {
            const acao = this.acoesComandos[nome];

            if (
                !acao ||
                !this.configuracaoPersonagem.comandos.includes(nome)
            ) {
                this.adicionarMensagem(
                    `Comando "${nome}" não está disponível para ${this.configuracaoPersonagem.nome}. Comandos disponíveis: ${this.configuracaoPersonagem.comandos.join(", ")}.`,
                    "erro"
                );
                return;
            }

            this.adicionarMensagem(`Executando ${nome}().`, "comando");
            await acao.executar();
            this.adicionarMensagem(
                `${this.configuracaoPersonagem.nome} ${acao.descricao}`,
                "sucesso"
            );
            this.atualizarEstado(acao.estado);
            this.mostrarMensagemCenario(
                `${this.configuracaoPersonagem.nome} ${acao.descricao}`
            );
        }

        async executarAtacar() {
            await this.animarPersonagem("ataque1");
            this.iniciarParado();
        }

        async executarAtacarForte() {
            await this.animarPersonagem("ataque2");
            this.iniciarParado();
        }

        async executarAndar() {
            await Promise.all([
                this.animarPersonagem("andar"),
                this.moverCenario(180, 900)
            ]);
            this.iniciarParado();
        }

        async executarCorrer() {
            await Promise.all([
                this.animarPersonagem("correr"),
                this.moverCenario(300, 720)
            ]);
            this.iniciarParado();
        }

        async executarCarregar() {
            await Promise.all([
                this.animarPersonagem("ataque1"),
                this.lancarProjetil({
                    imagem:
                        "./public/sprite/Fire-Wizard/Charge.png",
                    larguraQuadro: 64,
                    alturaQuadro: 64,
                    larguraFolha: 768,
                    quadros: 12,
                    quadroInicial: 0,
                    quadroFinal: 11,
                    atraso: 300,
                    duracao: 420,
                    recorte: "none"
                })
            ]);
            this.iniciarParado();
        }

        async executarCarregarForte() {
            await this.animarPersonagem("carregarForte");
            this.iniciarParado();
        }

        async executarBolaDeFogo() {
            await Promise.all([
                this.animarPersonagem("bolaDeFogo"),
                this.lancarProjetil({
                    imagem:
                        "./public/sprite/Fire-Wizard/Fireball.png",
                    larguraQuadro: 128,
                    larguraFolha: 1024,
                    quadros: 8,
                    quadroInicial: 5,
                    quadroFinal: 7,
                    atraso: 430,
                    duracao: 470,
                    recorte:
                        "inset(24% 0 18% 55%)"
                })
            ]);
            this.iniciarParado();
        }

        async executarJatoDeChamas() {
            await this.animarPersonagem("jatoDeChamas");
            this.iniciarParado();
        }

        async executarLancarFlecha() {
            await Promise.all([
                this.animarPersonagem("lancarFlecha"),
                this.lancarProjetil({
                    imagem:
                        "./public/sprite/Wanderer-Magican/Magic_arrow.png",
                    larguraQuadro: 128,
                    larguraFolha: 768,
                    quadros: 6,
                    quadroInicial: 4,
                    quadroFinal: 5,
                    atraso: 360,
                    duracao: 360,
                    recorte:
                        "inset(30% 0 24% 54%)"
                })
            ]);
            this.iniciarParado();
        }

        async executarLancarEsfera() {
            await Promise.all([
                this.animarPersonagem("lancarEsfera"),
                this.lancarProjetil({
                    imagem:
                        "./public/sprite/Wanderer-Magican/Magic_sphere.png",
                    larguraQuadro: 128,
                    larguraFolha: 2048,
                    quadros: 16,
                    quadroInicial: 11,
                    quadroFinal: 15,
                    atraso: 500,
                    duracao: 500,
                    recorte:
                        "inset(22% 0 20% 55%)"
                })
            ]);
            this.iniciarParado();
        }

        async executarPular() {
            await this.animarPersonagem("pular");
            this.iniciarParado();
        }

        async executarMachucar() {
            await this.animarPersonagem("machucar");
            this.iniciarParado();
        }

        async executarMorrer() {
            await this.animarPersonagem("morrer");
        }

        async executarParar() {
            this.iniciarParado();
        }

        animarPersonagem(nomeAnimacao, repeticoes = 1) {
            const animacao = this.animacoes[nomeAnimacao];

            if (!animacao) {
                throw new Error(`Animação desconhecida: ${nomeAnimacao}.`);
            }

            this.cancelarAnimacao();
            this.spritePersonagem.style.backgroundImage =
                `url("${animacao.imagem}")`;
            this.spritePersonagem.style.backgroundPosition = "0 0";
            this.spritePersonagem.style.backgroundSize =
                `${animacao.larguraFolha}px ${animacao.alturaQuadro}px`;
            this.spritePersonagem.style.width =
                `${animacao.larguraQuadro}px`;
            this.spritePersonagem.style.height =
                `${animacao.alturaQuadro}px`;
            this.spritePersonagem.style.transform =
                `scale(${animacao.escala * this.configuracaoPersonagem.escala})`;

            const duracaoPorQuadro = animacao.duracao / animacao.quadros;
            const inicio = performance.now();
            const infinito = repeticoes === Infinity;

            return new Promise((resolver) => {
                const atualizarQuadro = (tempoAtual) => {
                    const decorrido = tempoAtual - inicio;
                    const indiceQuadro = Math.floor(
                        decorrido / duracaoPorQuadro
                    );

                    if (infinito) {
                        const quadroAtual =
                            indiceQuadro % animacao.quadros;
                        this.spritePersonagem.style.backgroundPositionX =
                            `${-quadroAtual * animacao.larguraQuadro}px`;
                        this.animacaoAtualId =
                            requestAnimationFrame(atualizarQuadro);
                        return;
                    }

                    if (indiceQuadro >= animacao.quadros) {
                        this.spritePersonagem.style.backgroundPositionX =
                            `${-(animacao.quadros - 1) * animacao.larguraQuadro}px`;
                        this.animacaoAtualId = null;
                        resolver();
                        return;
                    }

                    this.spritePersonagem.style.backgroundPositionX =
                        `${-indiceQuadro * animacao.larguraQuadro}px`;
                    this.animacaoAtualId =
                        requestAnimationFrame(atualizarQuadro);
                };

                this.animacaoAtualId =
                    requestAnimationFrame(atualizarQuadro);
            });
        }

        iniciarParado() {
            this.animarPersonagem("parado", Infinity);
        }

        cancelarAnimacao() {
            if (this.animacaoAtualId !== null) {
                cancelAnimationFrame(this.animacaoAtualId);
                this.animacaoAtualId = null;
            }
        }

        moverCenario(distancia, duracao) {
            const inicio = this.deslocamentoCenarioAtual;
            const destino = Math.max(
                -this.limiteDeslocamentoCenario,
                inicio - distancia
            );
            const inicioTempo = performance.now();

            return new Promise((resolver) => {
                const atualizarMovimento = (tempoAtual) => {
                    const progresso = Math.min(
                        1,
                        (tempoAtual - inicioTempo) / duracao
                    );
                    const suavizacao = 1 - Math.pow(1 - progresso, 3);
                    this.deslocamentoCenarioAtual =
                        inicio + (destino - inicio) * suavizacao;
                    this.cenario.style.setProperty(
                        "--deslocamento-cenario",
                        `${this.deslocamentoCenarioAtual}px`
                    );

                    if (progresso < 1) {
                        requestAnimationFrame(atualizarMovimento);
                    } else {
                        resolver();
                    }
                };

                requestAnimationFrame(atualizarMovimento);
            });
        }

        async lancarProjetil(configuracao) {
            await this.esperar(configuracao.atraso);

            const inicioX =
                this.personagem.offsetLeft +
                this.personagem.offsetWidth * 0.62;
            const fimX = Math.max(
                inicioX + 100,
                this.cenario.clientWidth - 24
            );
            const inicioTempo = performance.now();
            const topo =
                this.personagem.offsetTop +
                this.personagem.offsetHeight * 0.34;

            this.projetilPersonagem.style.left = `${inicioX}px`;
            this.projetilPersonagem.style.top = `${topo}px`;
            this.projetilPersonagem.style.opacity = "1";
            this.projetilPersonagem.style.width =
                `${configuracao.larguraQuadro}px`;
            this.projetilPersonagem.style.height =
                `${configuracao.alturaQuadro || 128}px`;
            this.projetilPersonagem.style.backgroundImage =
                `url("${configuracao.imagem}")`;
            this.projetilPersonagem.style.backgroundSize =
                `${configuracao.larguraFolha}px ${
                    configuracao.alturaQuadro || 128
                }px`;
            this.projetilPersonagem.style.clipPath =
                configuracao.recorte;
            this.projetilPersonagem.style.setProperty(
                "--deslocamento-projetil",
                "0px"
            );

            return new Promise((resolver) => {
                const atualizarProjetil = (tempoAtual) => {
                    const progresso = Math.min(
                        1,
                        (tempoAtual - inicioTempo) /
                            configuracao.duracao
                    );
                    const suavizacao = 1 - Math.pow(1 - progresso, 3);
                    const deslocamento =
                        (fimX - inicioX) * suavizacao;
                    const quantidadeQuadros =
                        configuracao.quadroFinal -
                        configuracao.quadroInicial +
                        1;
                    const indiceQuadro = Math.min(
                        configuracao.quadroFinal,
                        configuracao.quadroInicial +
                            Math.floor(progresso * quantidadeQuadros)
                    );

                    this.projetilPersonagem.style.setProperty(
                        "--deslocamento-projetil",
                        `${deslocamento}px`
                    );
                    this.projetilPersonagem.style.backgroundPositionX =
                        `${-indiceQuadro * configuracao.larguraQuadro}px`;

                    if (progresso < 1) {
                        requestAnimationFrame(atualizarProjetil);
                    } else {
                        this.ocultarProjetilPersonagem();
                        resolver();
                    }
                };

                requestAnimationFrame(atualizarProjetil);
            });
        }

        esperar(milisegundos) {
            return new Promise((resolver) => {
                setTimeout(resolver, milisegundos);
            });
        }

        ocultarProjetilPersonagem() {
            this.projetilPersonagem.style.opacity = "0";
            this.projetilPersonagem.style.left = "0px";
            this.projetilPersonagem.style.top = "0px";
            this.projetilPersonagem.style.setProperty(
                "--deslocamento-projetil",
                "0px"
            );
        }

        limparTudo() {
            this.cancelarAnimacao();
            this.editor.value = "";
            this.saida.replaceChildren();
            this.deslocamentoCenarioAtual = 0;
            this.cenario.style.setProperty(
                "--deslocamento-cenario",
                "0px"
            );
            this.ocultarProjetilPersonagem();
            this.iniciarParado();
            this.atualizarEstado("Pronto");
            this.mostrarMensagemCenario("Código e saída limpos.");
        }

        adicionarMensagem(texto, tipo) {
            const linha = document.createElement("div");
            const hora = new Date().toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });

            linha.className = `saida__linha saida__linha--${tipo}`;
            linha.textContent = `[${hora}] ${texto}`;
            this.saida.appendChild(linha);
            this.saida.scrollTop = this.saida.scrollHeight;
        }

        atualizarEstado(texto) {
            this.estadoPersonagem.textContent = texto;
        }

        mostrarMensagemCenario(texto) {
            if (this.temporizadorMensagem !== null) {
                clearTimeout(this.temporizadorMensagem);
            }

            this.mensagemCenario.textContent = texto;
            this.mensagemCenario.classList.add(
                "cenario__mensagem--visivel"
            );

            this.temporizadorMensagem = setTimeout(() => {
                this.mensagemCenario.classList.remove(
                    "cenario__mensagem--visivel"
                );
                this.temporizadorMensagem = null;
            }, 1800);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        const jogo = new JogoMagicCode();
        jogo.iniciar();
    });
})();