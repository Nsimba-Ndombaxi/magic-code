# Magic Code

## Visão geral

**Magic Code** é um jogo educativo em desenvolvimento, pensado para ensinar programação por meio de ações visuais. O jogador deverá controlar personagens escrevendo comandos na linguagem própria do projeto, chamada **CodeScript**.

O objetivo é transformar o aprendizado de lógica de programação em uma experiência interativa: cada comando escrito pelo jogador deve provocar uma ação no jogo, apresentar uma resposta na área de saída e ajudar a compreender conceitos como sequências de comandos, decisões e estruturas de repetição.

## Objetivos do projeto

- Criar uma forma acessível e visual de praticar lógica de programação.
- Permitir que o jogador controle personagens por meio de comandos escritos.
- Oferecer feedback imediato sobre os comandos executados.
- Introduzir estruturas de repetição e outros conceitos de programação gradualmente.
- Manter uma interface simples, construída com HTML, CSS e JavaScript.

## Estado atual

A primeira versão jogável já está implementada:

- O `index.html` contém a área do jogo, o editor CodeScript, os controles e a área de saída.
- O `public/css/index.css` define o cenário, o painel, os controles, o output e o layout responsivo.
- O `public/js/index.js` conecta a interface às animações e executa a lista de comandos.
- O `public/js/CodeScript.js` contém um interpretador próprio, sem usar `eval` ou JavaScript arbitrário.
- A interface apresenta mensagens de execução, erros de sintaxe e comandos desconhecidos em português.

Ainda não há objetivos de partida, inimigos, vida, pontuação ou sistema de fases. Esta versão concentra-se no controle visual dos personagens por CodeScript.

O repositório já possui recursos visuais e sonoros que poderão ser usados na evolução do jogo:

- Sprites de personagens e ações em `public/sprite/`.
- Arquivos de áudio em `public/audio/`.
- Uma fonte personalizada em `public/font/`.

As sprites do Fire-Wizard e do Wanderer-Magican estão ligadas ao jogo. Os ficheiros de áudio continuam disponíveis no repositório, mas não são apresentados na interface simplificada.

## Ideia do jogo

O jogador escreve comandos CodeScript para orientar o personagem escolhido. Os comandos disponíveis dependem das animações existentes de cada personagem.

O Fire-Wizard reconhece:

```text
atacar()
atacarForte()
andar()
correr()
carregar()
bolaDeFogo()
jatoDeChamas()
pular()
machucar()
morrer()
parar()
```

O Wanderer-Magican reconhece:

```text
atacar()
atacarForte()
andar()
correr()
carregar()
carregarForte()
lancarFlecha()
lancarEsfera()
pular()
machucar()
morrer()
parar()
```

Cada comando usa uma animação existente do personagem selecionado. O Fire-Wizard usa `Fireball.png` para a bola de fogo, enquanto o Wanderer-Magican usa `Magic_arrow.png` e `Magic_sphere.png` para os projéteis. A repetição permite executar uma ação ou um bloco de ações várias vezes:

```text
repetir(3) {
  atacar()
}
```

O limite atual é de 1 a 10 repetições por bloco. Também são aceitas repetições aninhadas.

Os comandos são apresentados na área do jogo e os resultados aparecem na área de saída.

## Interface implementada

A interface reúne três áreas principais:

1. **Área do jogo**
   Exibir o cenário, os personagens e as ações produzidas pelos comandos.

2. **Editor CodeScript**
   Permitir escrever, revisar e executar comandos, incluindo estruturas de repetição.

3. **Área de saída**
   Mostrar mensagens, resultados, erros e informações sobre a execução dos comandos.

O output fica logo abaixo da tela do jogo. Os controles permitem executar o código, limpar o editor e a saída e executar com `Ctrl + Enter`.

O cenário usa `public/img/WhatsApp Image 2026-12-14 at 14.03.36.jpeg` como fundo repetido horizontalmente. A imagem é dimensionada pela altura da área de jogo e deslocada na direção oposta ao movimento do personagem.

## CodeScript

CodeScript é a linguagem criada para o Magic Code. A primeira versão utiliza uma sintaxe simples, com comandos sem argumentos e blocos de repetição.

A implementação atual:

- Analisa o texto escrito no editor.
- Reconhece comandos sem executar JavaScript arbitrário.
- Executa ações correspondentes no personagem.
- Apresenta resultados ou erros na área de saída.
- Permite repetir blocos de comandos.
- Mantém a aplicação ativa quando encontra erro de sintaxe ou comando desconhecido.

Comandos desconhecidos são apresentados como erro, mas não interrompem os comandos válidos seguintes.

## Sprites dos personagens

Os sprites estão em `public/sprite/Fire-Wizard/` e `public/sprite/Wanderer-Magican/` como folhas horizontais. Todas as folhas possuem uma única direção visual, com o personagem olhando para a direita.

### Fire-Wizard

- `Idle.png`: 7 quadros de 128×128.
- `Walk.png`: 6 quadros de 128×128.
- `Run.png`: 8 quadros de 128×128.
- `Attack_1.png`: 4 quadros de 128×128.
- `Attack_2.png`: 4 quadros de 128×128.
- `Charge.png`: 12 quadros de 64×64, usados exclusivamente como projétil do comando `carregar()`.
- `Fireball.png`: 8 quadros de 128×128.
- `Flame_jet.png`: 14 quadros de 128×128.
- `Hurt.png`: 3 quadros de 128×128.
- `Jump.png`: 9 quadros de 128×128.
- `Dead.png`: 6 quadros de 128×128.

### Wanderer-Magican

- `Idle.png`: 8 quadros de 128×128.
- `Walk.png`: 7 quadros de 128×128.
- `Run.png`: 8 quadros de 128×128.
- `Attack_1.png`: 7 quadros de 128×128.
- `Attack_2.png`: 9 quadros de 128×128.
- `Charge_1.png`: 4 quadros de 144×128.
- `Charge_2.png`: 3 quadros de 128×128.
- `Magic_arrow.png`: 6 quadros de 128×128.
- `Magic_sphere.png`: 16 quadros de 128×128.
- `Hurt.png`: 4 quadros de 128×128.
- `Jump.png`: 8 quadros de 128×128.
- `Dead.png`: 4 quadros de 128×128.

O jogo usa essas folhas diretamente. Não há folhas separadas para outras direções ou animações não presentes nos arquivos.

Ao andar ou correr, o personagem permanece aproximadamente no mesmo ponto da tela e as camadas do cenário deslocam-se na direção oposta. O movimento é limitado para preservar o cenário visível.

## Convenções de implementação

O projeto será desenvolvido com HTML, CSS e JavaScript. Na implementação, os nomes de funções, métodos, variáveis, classes CSS e IDs deverão ser escritos em português.

Os nomes dos comandos CodeScript também deverão permanecer claros e próximos da linguagem do jogador, como `atacar()` e `defender()`.

## Estrutura atual

```text
index.html                 Estrutura da tela, editor, controles e saída
public/
  audio/                   Recursos sonoros
  css/index.css            Estilos do cenário e da interface responsiva
  font/                    Fonte personalizada
  js/
    index.js               Inicialização, execução e animações
    CodeScript.js          Interpretador controlado da linguagem
  sprite/                  Sprites de personagens e ações
skill/                     Recursos auxiliares de habilidades, não usados pela aplicação
```

## Como visualizar o estado atual

Abra o arquivo `index.html` em um navegador ou sirva a pasta com um servidor HTTP local:

```text
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`. Escreva comandos no editor e selecione **Executar código**. O botão **Limpar** apaga o código e a saída.