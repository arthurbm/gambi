# Direção da próxima landing do Gambi

[Produto e pesquisa](./README.md) · **Estado em 2026-12-12** — Preservar os textos de abertura. Explorar uma assinatura tipográfica sem símbolo e mostrar as conexões durante a ação.

**Próxima decisão** — Avaliar [a cena das duas máquinas](./presentations/landing-conexoes.html). Quem assiste consegue explicar como o Gambi permite que seu app use ferramentas de outras pessoas? A [ADR-0001](../adr/0001-landing-redesign.md) registra as escolhas que deram origem à página publicada.

## Abertura a preservar

> **Pessoas e IAs, no app que você criar.**
>
> O Gambi conecta seu app aos agentes e modelos que outras pessoas já usam. Envie pedidos e receba respostas pela rede local.

> **People and AI, together in your app.**
>
> Connect your app to the agents and models people already use. Gambi carries requests and replies across your local network.

## Para quem escrevemos

Uma pessoa que sabe programar, já usa ferramentas como o Claude Code e quer criar algo com outras pessoas. Ela deve entender o que pode construir sem conhecer a arquitetura do Gambi. Quem quiser implementar a ideia precisa encontrar o caminho para o código e a documentação.

## O que a pessoa deve levar da página

1. **Possibilidade.** Posso criar experiências coletivas com IA que seriam difíceis de montar por conta própria.
2. **Como funciona.** Meu app consegue usar modelos e agentes que pessoas diferentes conectam a partir das próprias máquinas. Eu defino o que o grupo faz com eles. Também posso criar uma experiência em que parte do público participa sem trazer uma IA.
3. **Confiança.** Cada pessoa pode contribuir sem entregar ao Gambi suas chaves de provedor ou seus logins. O uso pressupõe uma rede de confiança.

## Primeira ação

Priorizar uma demonstração interativa na própria página, com “Ver em ação” como convite principal. Manter o início rápido acessível desde o começo e dar destaque à instalação depois da demonstração.

Na seção de primeiro uso, priorizar “Copiar instruções para meu agente” e manter uma alternativa manual. O agente que recebe as instruções ajuda na configuração. Conectar um agente ao Gambi é uma escolha separada. O primeiro teste deve funcionar em uma máquina e terminar com uma resposta ou um arquivo que a pessoa possa conferir. Convidar outra pessoa pode vir depois.

Oferecer duas instruções copiáveis em momentos distintos. “Experimentar o Gambi” conduz ao primeiro resultado local. “Integrar ao meu projeto” orienta o agente a inspecionar o projeto existente e propor uma integração adequada à aplicação. Não pressupor que o visitante deseja gerar um projeto novo.

Explicitar que uma pessoa pode testar vários modelos ou agentes no mesmo computador. Quem já tem um grupo pode conectar outras máquinas desde o começo. Deixar o código como consulta opcional para quem quer integrar o Gambi ao próprio app.

## Direção visual

Manter um tom sério e direto. Apresentar as pessoas pelo nome e identificar a ferramenta de cada uma antes de falar em grupo. Preservar a ideia de acompanhar as contribuições passando pelo Gambi. O movimento deve mostrar o pedido chegando às máquinas, as respostas voltando ao app e o efeito da decisão humana.

### Estudo em avaliação

Na [cena das duas máquinas](./presentations/landing-conexoes.html), Bia conecta o Qwen e Caio conecta o Codex. O Gambi leva os pedidos do app e traz os resultados. Mostrar duas trocas independentes. O modelo da Bia responde a uma pergunta. O agente do Caio cria um arquivo. Quem programa o app escolhe quais ferramentas chamar e como usar os resultados.

O estudo simula as trocas no navegador. A janela “Seu app” representa o software que o visitante pode criar. Os notebooks e os controles de etapa permitem rever cada troca separadamente. A sequência completa funciona sem cliques. Usar uma legenda curta por vez. Reservar as explicações sobre instalação e integração para a seção de primeiro uso.

### O que aprendemos com os estudos

- A cena de Bia e Caio foi bem recebida. As três colunas de texto e os dois parágrafos abaixo disputavam atenção com a animação. Encadear um resumo e uma lista de tarefas também sugeria um fluxo específico demais.
- [Maré no Recife](./presentations/landing-mare.html) acertou na direção artística. O gráfico interativo e a história das marés concentraram a atenção no app fictício. Preservar a linguagem de ilustração e abrir com o que o próprio Gambi faz. Guardar exemplos completos de aplicações para depois.
- Da primeira rodada, manter a ideia de abertura de **Pauta** e a passagem pelo Gambi de **Sinais**. Descartar a capa de disco e o fundo roxo das tentativas anteriores.
- No [comparador da segunda rodada](./presentations/landing-explorations.html), descartar **A · Cabos**, **C · Trilhas** e os três símbolos. Os percursos de A e C pareceram artificiais. Só o movimento dos fios de **B · Coro** despertou algum interesse. Isso deixa em aberto a escolha de cores, tipografia e composição.
- A revisão de um guia foi um exemplo provisório. Nela, dois agentes e um modelo devolvem frases curtas. A escolha de Lu muda o título de um capítulo, mas a simulação deixa de mostrar o que um agente pode executar. Testar uma contribuição que o app possa incorporar, como um arquivo criado a partir da escolha de Lu.

Identificar a simulação como tal. Em cinco segundos, deve dar para entender que pessoas diferentes conectam suas IAs a um app. Quem acompanha a cena vê o que elas fizeram juntas. Quem quiser pode explorar outras possibilidades. Com o movimento desativado, a contribuição de cada pessoa e o resultado devem continuar visíveis.

## Sequência da página

1. Apresentar o que alguém pode construir com o Gambi.
2. Mostrar como o Gambi conecta o app às ferramentas de cada pessoa e o que volta de cada máquina.
3. Distinguir o que vem com o Gambi do que o visitante programa.
4. Mostrar outras aplicações possíveis.
5. Orientar o primeiro uso e mostrar como reconhecer que funcionou.
6. Responder às dúvidas frequentes.

A demonstração substitui a tabela comparativa. O visitante deve reconhecer a contribuição de cada máquina antes de conhecer as particularidades de uma aplicação. Os detalhes do protocolo ficam na documentação.

## Linguagem

Escrever em português brasileiro e inglês com ritmo e construções naturais em cada idioma. A proposta precisa fazer sentido antes de o visitante conhecer o vocabulário do projeto. Usar os nomes técnicos quando ajudarem a implementar ou esclarecer uma dúvida. No texto em português, “sala” reúne participantes e “sessão” designa uma conversa com um agente.

## O papel das pessoas

Posicionar o Gambi como ferramenta para criar experiências coletivas com IA. Dar protagonismo a uma ação humana que muda o resultado do grupo. Mostrar também a possibilidade de um único desenvolvedor reunir vários modelos. Evitar depender da premissa de que as outras ferramentas de agentes atendem apenas uma pessoa.

Mostrar o que muda quando alguém traz um agente de código que usa na própria máquina. Por exemplo, o app pode pedir a um agente que produza um arquivo e usar esse resultado no trabalho do grupo. Uma pessoa também pode participar só das decisões. A colaboração pode ocorrer em momentos diferentes. A escolha de uma futura interface colaborativa e a durabilidade das sessões continuam em aberto.

## O que a demonstração precisa esclarecer

Desde a primeira tela, deixar claro que o Gambi é uma ferramenta para quem desenvolve aplicações. Identificar o que o Gambi fornece e quais decisões pertencem ao app do exemplo. Quem assiste à demonstração deve saber o que terá ao instalar o Gambi.

O exemplo termina com uma decisão humana e uma mudança visível no resultado. Identificar a simulação como um exemplo de app que alguém poderia construir. A explicação do Gambi deve continuar inteligível com a demonstração oculta. Na revisão, pedir a alguém que descreva o que receberia ao instalar o Gambi e o que ainda precisaria programar.

Manter os limites de confiança e privacidade junto da demonstração. Nas perguntas frequentes, explicar onde o Gambi roda, quem pode usar os recursos da rede, de quem é o consumo, quais arquivos podem ser enviados e o que se pode acompanhar ou recuperar de uma conversa com um agente. Evitar prometer sessões duráveis.

Mencionar o [Gambiarra LLM Club](https://gambiarra.club/) discretamente junto aos exemplos, associado a uma aplicação concreta. Reservar a história do clube, fotos e relatos mais longos para fora da landing.

## Aplicação de referência

Como iniciativa posterior à landing, selecionar uma experiência construída sobre o Gambi que outras pessoas possam executar, estudar e modificar. Ela pode vir do Gambiarra Lab. O objetivo é mostrar como uma aplicação completa usa o Gambi. Um gerador de projetos ou um modelo inicial de aplicação fica fora dessa proposta. A [visão de produto](./vision.md#order-of-exploration) registra a ordem de exploração e as questões ainda em aberto.
