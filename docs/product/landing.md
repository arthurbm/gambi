# Direção da landing do Gambi

[Produto e pesquisa](./README.md) · **Estado em 2026-12-28:** a landing foi refeita em torno de um filtro de linha. A decisão está na [ADR-0001, E15](../adr/0001-landing-redesign.md) e o sistema visual, no [DESIGN.md](../../apps/docs/DESIGN.md).

**Próxima decisão:** mostrar a página a quem ainda não conhece o Gambi e ouvir como a pessoa explica o que viu. As dúvidas estão em [Perguntas em aberto](#perguntas-em-aberto).

## Abertura aprovada

> **Pessoas e IAs, no app que você criar.**
>
> O Gambi conecta seu app aos agentes e modelos que outras pessoas já usam. Envie pedidos e receba respostas pela rede local.

> **People and AI, together in your app.**
>
> Connect your app to the agents and models people already use. Gambi carries requests and replies across your local network.

Título e texto de abertura foram aprovados e não mudam sem uma nova decisão.

## Para quem escrevemos

Uma pessoa que sabe programar, já usa ferramentas como o Claude Code e quer criar algo com outras pessoas. Ela deve entender o que pode construir sem conhecer a arquitetura do Gambi. Quem quiser implementar a ideia precisa encontrar o caminho para o código e a documentação.

## O que a pessoa deve levar da página

1. **Possibilidade.** Posso criar experiências coletivas com IA que seriam difíceis de montar por conta própria.
2. **Como funciona.** Meu app usa modelos e agentes que cada pessoa conecta a partir da própria máquina. O que o grupo faz com eles é código meu. Parte do público pode participar sem trazer uma IA.
3. **Confiança.** Cada pessoa contribui sem entregar chaves nem logins. O uso pressupõe uma rede de confiança.

## O conceito

A página gira em torno de um objeto real, um filtro de linha brasileiro sobre uma mesa amarela.

- **O filtro** é o hub.
- **Cada plugue** é a IA de uma pessoa, com uma cor de fio e o nome escrito em fita crepe.
- **O fio terra**, verde e amarelo, leva até "Seu app".
- **O app** se preenche com o que cada IA devolve. Quem puxa um plugue vê aquela parte sair.

O exemplo é uma página de evento. A Bibi traz o Qwen, o Arthur traz o Codex, a Lu traz o Claude Code e o Caio traz o Llama. As mesmas pessoas e cores aparecem nos comandos, nos exemplos e no diagrama de "Como funciona".

Gambiarra aqui é engenhosidade, tratada a sério. O objeto já traz a referência brasileira, sem precisar de cenário regional.

## Sequência da página

1. **Abertura.** O filtro de linha, o app e duas ações: "Começar" e "Configurar com meu agente".
2. **Um comando de cada lado.** O que a pessoa roda no computador dela, o que você escreve no app e o que volta. Um caso com modelo e outro com agente.
3. **O resto é ideia sua.** Um teste às cegas em que dá para votar, um debate e um texto a várias mãos.
4. **Antes de conectar.** O que passa pelo Gambi, o que fica no computador da pessoa, o aviso de rede de confiança e cinco perguntas.
5. **Começar.** Um bloco de comando e um botão que copia as instruções para o agente.
6. **Clube.** De onde vem o nome e um link para o Gambiarra LLM Club.

Os detalhes ficam em "Como funciona", que monta o mesmo filtro um passo por vez, e na documentação.

## O que foi rejeitado

| Tentativa | Por que saiu |
| --- | --- |
| Display de anéis | Abria com "hub" e com jargão. O visitante precisava entender a arquitetura primeiro. |
| Comparação entre uma pessoa e muitas | Dependia da premissa de que as outras ferramentas atendem só uma pessoa. |
| Personagens ilustrados | A página parecia um guia, e os desenhos não explicavam o produto. |
| Rede na abertura e bancada logo abaixo | A mesma história aparecia duas vezes, com imagens sem relação entre si. |
| Ilustração tropical ou infantil, e o frevo na home | A referência regional passou do ponto. |
| Seção de início com vários caminhos | Confundia. Ficaram um bloco de comando e um botão tracejado, com o executor.sh como referência. |
| Tons pastel | Fora da direção. A página usa cores cheias. |
| Visual genérico de site de IA | Não dizia nada sobre o Gambi. |
| Símbolos para a marca | Descartados nos estudos. A assinatura é só o nome, em minúsculas. |

Os estudos anteriores continuam em [`presentations/`](./presentations/) como histórico.

## Linguagem

Escrever em português brasileiro e inglês com ritmo e construções naturais em cada idioma. A proposta precisa fazer sentido antes de o visitante conhecer o vocabulário do projeto. "Hub", "sala" e "túnel" são explicados em "Como funciona". No texto em português, "sala" reúne participantes e "sessão" designa uma conversa com um agente.

Manter os limites de confiança e privacidade claros. Não prometer sessões duráveis nem controle de acesso que o hub não tem.

## Perguntas em aberto

- **Compreensão.** Em cinco segundos, dá para entender que pessoas diferentes conectam suas IAs a um app? A pessoa consegue dizer o que recebe ao instalar o Gambi e o que ainda precisa programar?
- **Exemplo ou produto.** Fica claro que a página de evento é um app que alguém poderia criar, e não algo que vem com o Gambi?
- **Integrar a um projeto existente.** Hoje o texto para o agente só cuida da primeira configuração. Onde entraria um texto para integrar o Gambi a um projeto, sem criar um terceiro caminho em "Começar"?
- **Decisão humana.** A votação e o texto a várias mãos bastam para mostrar que as pessoas mudam o resultado? Na abertura, a ação do visitante é só conectar e desconectar.
- **Código dos exemplos.** O texto a várias mãos leva ao guia de agentes, sem uma receita própria. Vale escrever uma?

## Aplicação de referência

Como iniciativa posterior à landing, selecionar uma experiência construída sobre o Gambi que outras pessoas possam executar, estudar e modificar. Ela pode vir do Gambiarra Lab. O objetivo é mostrar como uma aplicação completa usa o Gambi. Um gerador de projetos ou um modelo inicial de aplicação fica fora dessa proposta. A [visão de produto](./vision.md#order-of-exploration) registra a ordem de exploração e as questões ainda em aberto.
