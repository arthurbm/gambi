# Direção de pesquisa: experiências sociais entre LLMs (TCC)

[Produto e pesquisa](./README.md) · **Estado** — Exploratório. Texto inicial de 2026-06-17, com atualização em 2026-12-12.

**Pergunta em discussão** — Como projetar experiências coletivas em que cada pessoa possa escolher quando participar diretamente, quando se fazer representar por um agente e quando combinar as duas formas?

**Próximo teste a desenhar** — [Como reconhecer se alguém se sentiu representado?](#representacao)

**Relacionado:** [`vision.md`](./vision.md) (Gambi Agents), [`../adr/0003-tunnel-first-transport.md`](../adr/0003-tunnel-first-transport.md), [`../adr/0001-landing-redesign.md`](../adr/0001-landing-redesign.md)

> Este documento registra a intenção de pesquisa/TCC do mantenedor. **Não é uma ADR** (não decide nada irreversível) nem um **PRD** (não há escopo de entrega). Serve para alinhar a conversa com o orientador e ancorar futuras PRDs/issues.

## Tese

Gambi como a **infraestrutura/protocolo prático onde experiências sociais entre LLMs acontecem** — em eventos presenciais e dentro de produtos. Aqui "social" significa uso conjunto de múltiplos modelos (e das pessoas por trás deles) para uma tarefa, uma conversa, um jogo, um debate — qualquer interação multi-participante.

O [**Gambiarra LLM Club**](https://gambiarra.club) é o campo de experimentação e validação: eventos reais, com pessoas reais plugando seus LLMs locais numa sala compartilhada.

O código e o registro dessas experiências ficam em [`gambiarra-lab`](https://github.com/arthurbm/gambiarra-lab), com o board do evento de 2026-08-23, o orquestrador e as notas sobre *As três inteligências*. O TCC usa o lab como campo de validação, mas não se reduz a ele.

## Duas camadas (e onde a pesquisa mora)

```
┌──────────────────────────────────────────────────────────────┐
│  Experiências sociais  (apps / eventos)                       │
│  arenas · debates · jurados · jogos · NPCs multi-persona      │
└───────────────────────────┬──────────────────────────────────┘
                            │ constrói sobre
        ┌───────────────────┴────────────────────┐
        │ (ii) Primitivas sociais   [PESQUISA/TCC]│  ← "Gambi Agents"
        │ turnos · conversa · contexto compart.   │    (parkado p/ produto
        │ interação entre agentes pessoais        │     em vision.md)
        └───────────────────┬────────────────────┘
                            │ sobre
        ┌───────────────────┴────────────────────┐
        │ (i) Substrato social-ready   [PRODUTO]  │  ← Gambi hoje
        │ hub · túnel · roteamento · presença     │
        │ observabilidade · join sem fricção      │
        └───────────────────┬────────────────────┘
                            │ tunnel-first (ADR-0003)
        ┌───────────────────┴────────────────────┐
        │ LLMs locais das pessoas (Ollama, etc.)  │
        └─────────────────────────────────────────┘
```

- **(i) Substrato social-ready — produto de hoje, lean.** Hub + túnel + roteamento OpenAI-compatible + observabilidade. A sala torna multi-participante trivial (join sem fricção, presença, eventos), e a *lógica social* é construída pela aplicação. É onde o produto deve investir agora (adotabilidade), e é o que `vision.md` já delimita.
- **(ii) Primitivas sociais — fronteira de pesquisa (TCC) / "Gambi Agents".** Turnos, conversa entre participantes, contexto compartilhado, interação entre agentes pessoais. É a camada de orquestração que `vision.md` explicitamente parkou para o produto — e é justamente a matéria-prima de uma contribuição de pesquisa: propor e validar um *protocolo* para interação social entre LLMs heterogêneos sobre transporte tunnel-first.

## Evidência motivadora

Um membro do clube (caso `gambiarra-arena`, prof. Filipe Calegario) reconstruiu o stack inteiro — transporte, registro de participante, presença, roteamento e até uma arena 2D — em vez de usar o Gambi. A causa-raiz foi a **parede de adotabilidade do substrato** (onboarding só por CLI, sem modo de dev local, sem história guiada de "construa sobre mim"; somado a falhas de erro silencioso — issues #54 e #55), **não** falta de primitivas sociais: ele construiu 6 jogos sociais sozinho.

Leitura: o substrato (i) precisa ficar adotável **antes** de a camada (ii) ter público. E a camada (ii) é o que diferencia o Gambi de gateways tipo OpenRouter — "ponha o LLM da galera na sala" é a moldura que eles não copiam.

## Tensão a namorar

- **Produto** quer substrato lean (i).
- **Pesquisa/TCC** quer empurrar a fronteira do protocolo (ii).

As duas coisas convivem, mas cada decisão deve rotular qual chapéu está usando — para o produto não overpromise orquestração que ainda não existe, e para a pesquisa não ficar refém do roadmap de produto.

## Enquadramento de pesquisa (em alinhamento — 2026-06-17)

**Tipo de contribuição:** artefato de **sistemas/protocolo (a)** com um fio de **HCI/experiência (b)**. O foco é projetar/construir/avaliar a camada de interação social; o clube fornece validação de campo que naturalmente gera evidência de experiência.

**Unidade de participação: agente pessoal, não só endpoint de modelo.** O objeto evoluiu de "LLMs" para **agentes** — na linha dos "Claws" (Karpathy, 2026-02): uma camada acima dos agentes de LLM que leva orquestração, escalonamento, contexto, tool-calls e persistência a outro nível (ex.: NanoClaw, ~4k linhas, configurável via skills). Cada participante é um *agente pessoal* (identidade, memória, ferramentas, autonomia), não um endpoint roteável.

**Desiderata:** comunidade de agentes/modelos **heterogêneos**, **configs diferentes**, **sob demanda**, contribuídos por **pessoas**. Local-first é **um sabor** (a proposta do clube), **não** a restrição — não focar exclusivamente em local.

**Hipótese a investigar** — O que muda na colaboração quando pessoas diferentes trazem agentes de diferentes plataformas e podem escolher como cada um as representa? O recorte envolve estado compartilhado, turnos, intervenção humana e atribuição de autoria. A existência de experiências coletivas com IA já tem precedentes.

**Humano no loop (dimensão central, a explorar).** Não é só multiagente: o **humano participa ativamente** — controlando agentes, fazendo *steering*, participando diretamente — **ao lado** de agentes autônomos. Experiências sociais **mistas humano-agente**. Encaixa na pegada de criatividade computacional/HCI e reforça o lado (E).

**Papel do Gambi:** **instrumento / implementação de referência / host** — não a tese. A tese é maior que o Gambi.

**Disciplina-casa: criatividade computacional.** O orientador é de **computação** (forte em agentes/IA) e costuma pegar projetos de **criatividade computacional** — que por natureza combinam *construir um sistema* + *estudar a experiência/artefato criativo*. Isso dissolve a falsa escolha (P) vs (E): a contribuição é **dupla e conjunta** — o **modelo de experiência (E)** + a **implementação de referência (P)** que o instancia —, exatamente o formato de um TCC de criatividade computacional.

**Orientação (em aberto):** o orientador do clube cobre as duas pontas (agentes + criatividade), então o segundo professor (eng. de software) é **estratégico**, não uma necessidade técnica. Co-orientação a decidir — item pra call.

**Recorte tratável (anti-moonshot) — para não "ficar demais":**
- **Cross-platform = (β) modelo + UM bridge mínimo.** O modelo é agnóstico de plataforma por design; a implementação fica **no Gambi** + **um único** agente externo (ex.: um Claw/NanoClaw ou agente A2A) participando de **uma** experiência, pra provar a generalidade sem virar moonshot. (Rejeitados: α = só argumentar; γ = várias pontes = moonshot.)
- **Poucas experiências.** Ancorar em **1–3 experiências sociais concretas** (ex.: debate, criação colaborativa, jogo), não um catálogo.
- **Não inventar protocolo universal.** Estender o transporte do Gambi e apoiar no que já existe (A2A/MCP como vizinhos), não competir com a Google.

## Fios em aberto (para sessões dedicadas)

- O **protocolo de interação social** em si: turnos, contexto compartilhado, identidade/capacidade dos participantes.
- **Interação entre agentes pessoais** — pessoas representadas por seus próprios agentes na sala.
- **Metodologia de validação** no clube: que métricas, que experiências, que coleta de dados (o `gambiarra-arena` já loga eventos de alto nível — conexões, rodadas, votos, ciclo de vida do mundo).
- Como/se isso **reabre a fronteira de escopo** do `vision.md`.

<a id="representacao"></a>

### Representação e autoria (2026-12-12)

Um agente pode levantar uma objeção para estimular o debate sem representar a opinião de ninguém. Outro pode preparar uma contribuição para uma pessoa, que decide se ela expressa sua posição. Vale observar separadamente quem iniciou uma fala, quem a autorizou e a quem o grupo a atribuiu.

Em debates que precisam levar a uma decisão, distinguir a liberdade de propor alternativas da autoridade para escolher entre elas. Uma pessoa pode permitir que seu agente questione ideias espontaneamente e reservar para si o voto. Uma pergunta a testar é se o grupo percebe essa diferença. Registrar a decisão, quem a tomou e o que mudou em consequência permite comparar a discussão com seu efeito. A dinâmica de divergência e convergência se inspira no [Double Diamond do Design Council](https://www.designcouncil.org.uk/resources/the-double-diamond/).

A [strateegia](https://strateegia.digital/pt) e a [descrição do squad.ai pela TDS](https://biblioteca.tds.company/tds-books-24-anotacoes-para-2024) documentam o uso de assistentes em colaboração e debate. Essas fontes não estabelecem o grau de autonomia nem a quem cada fala era atribuída. Em [*As Três Inteligências, Revisitadas*](https://biblioteca.tds.company/ebook-as-tres-inteligencias-revisitadas), Meira et al. (2026, seção 6.2.2, p. 88) descrevem agentes como interlocutores ocasionais de uma equipe e discutem riscos de convergência e autoria difusa. Ver também as [notas de leitura do Lab](https://github.com/arthurbm/gambiarra-lab/blob/main/docs/tres-inteligencias-revisitadas-notas.md).

O que muda quando uma pessoa pode decidir como seu agente a representa diante do grupo? Uma experiência pode reunir quem traz um agente configurado, quem usa um modelo oferecido pela organização e quem participa diretamente. Uma mesma pessoa pode contribuir com várias ferramentas. Contar agentes conectados não mede participação humana.

Uma comparação possível é manter a tarefa e os modelos constantes e variar o momento da intervenção humana. Em uma rodada, cada pessoa revisa a sugestão em privado antes de publicá-la. Em outra, as sugestões aparecem no grupo como rascunhos e cada pessoa pode editá-las antes da decisão coletiva. Usar contexto fictício em ambas. Observar quais propostas mudam, de quem partem as mudanças e se as pessoas se sentem representadas no resultado. A colaboração pode ser assíncrona.

Essa é uma hipótese de estudo. A [ordem de exploração do produto](./vision.md#order-of-exploration) trata separadamente de autorização e isolamento, que a interface do experimento sozinha não garante.

## Próximos passos

Após fechar o diagnóstico de adotabilidade (issues #54, #55 e os levers de onboarding / dev-mode / build-on), formalizar via `/to-prd` e/ou `/to-issues`:

- o **reposicionamento** (emenda ao ADR-0001, D1/D4);
- os **levers de adotabilidade**;
- o **escopo de pesquisa** da camada (ii).
