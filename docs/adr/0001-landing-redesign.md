# ADR: Reposicionamento da Landing Page (problem-first)

**Status:** Aceito
**Data:** 2026-04-29
**Escopo:** `apps/docs` (landing + docs de use cases)
**Substitui parcialmente:** `docs/PLAN-landing-docs.md` (plano removido na reorg de docs em 2026-05-17; conteúdo histórico no git log)

> **Nota editorial (2026-05-17):** durante a reorganização da pasta `docs/`, paths citados nesta ADR foram atualizados in-place para refletir a nova estrutura (`docs/reference/`, `docs/adr/`, `docs/product/`). O conteúdo decisório do documento não foi alterado.

---

## 1. Contexto

A landing atual (`apps/docs/src/components/Lander.astro` + `apps/docs/src/content/docs/index.mdx`) e a página de use cases (`apps/docs/src/content/docs/guides/challenges.md`) foram escritas no momento em que o produto se vendia como "share local LLMs across your network". Esse posicionamento é solution-first e não reflete a direção em que o projeto está caminhando.

Restrições e contexto que moldaram esta decisão:

- **O produto atual entrega substrato, não orquestração.** Hub HTTP + túnel WebSocket + roteamento OpenAI-compatible + SSE. Fim. `docs/product/vision.md` é explícito que orquestração de agentes está fora de escopo agora.
- **A direção futura é umbrella, modelo LangChain.** O dono pretende, no longo prazo, transformar `gambi.sh` numa página de marca com vários produtos-irmãos (sendo "Gambi Agents" um dos próximos). O produto atual será renomeado em outra iteração.
- **Os use cases atuais são fracos.** "Dev Teams", "Hackathons", "Research Labs", "Home Labs", "Education" são genéricos e não dão visão. Em particular:
  - **Hackathon é teatral.** Em hackathon real cada dev usa frontier model em harness (Claude Code, Codex), não pluga seu Ollama na sala dos amigos.
  - **Home Server é descartável.** Tailscale e similares resolvem isso melhor e com mais segurança. O fato de a Gambi ter túnel é incidental, não é o pitch.
- **Multi-pessoa é uso secundário, não primário.** O modelo room/participant suporta, mas o uso real majoritário é um único dev misturando provedores (Ollama local + cloud APIs) atrás de uma sala. Ancorar o produto em "junte os LLMs da galera" foi gambiarra retórica.

---

## 2. Decisões

### D1 — Posicionamento: "fabric + canvas"

A landing apresenta a Gambi como **substrato (sala) onde experiências multi-LLM acontecem**. A hero fala da experiência (canvas); a sub-hero ancora na realidade técnica (fabric/sala).

**Rejeitadas:**
- *Pivot puro pra "experiências colaborativas"* — overpromise, orquestração não existe ainda.
- *Foco em "AI gateway pra devs"* — perde a alma do projeto, vira commodity vs OpenRouter sem ângulo de vitória.
- *Manter "share local LLMs across your network"* — solution-first; não engaja builders e mistura mensagem com home server.

### D2 — Escopo desta iteração: landing de produto único, brand-aware

> **Parcialmente emendado em 2026-08-16** (§ 7, E1): a rejeição a tiles "coming soon" cai; o resto vale.

Esta iteração **não** transforma a landing em página de marca-guarda-chuva. O produto atual mantém o nome "Gambi" e a página fala dele. A copy é escrita pra que, quando o Gambi Agents existir, a transição pra formato umbrella seja **aditiva**, não destrutiva.

**Rejeitadas:**
- *Reorganizar como brand-page já com tiles "coming soon"* — escopo inflado, força decisão de naming prematura, mostra produto vazio.
- *Ignorar completamente o futuro umbrella* — gera retrabalho na próxima iteração.

### D3 — Hero: framing híbrido (canvas-first, fabric-anchored)

> **Emendado em 2026-08-16** (§ 7, E4): a hero não nomeia categoria — nem "room", nem "gateway".
>
> **Substituído em 2026-10-24** (§ 7, E7): a hero atual é "Bring your model. Bring your harness. Keep your keys.".
>
> **Substituído em 2026-11-06** (§ 7, E11): a hero passa a ser "Agent tools are built for one person. Gambi is built for many.".
>
> **Emendado em 2026-11-06** (§ 7, E14): a hero atual é "Agent tools are built for one person. With Gambi, you build for many.".
>
> **Substituído em 2026-12-28** (§ 7, E15): a hero atual é "People and AI, together in your app.".

**Tagline (h1):** "A room where many LLMs collaborate."

**Sub-hero:** "Arenas, judge panels, debate clubs, multi-persona NPCs, model-to-model reasoning chains. Mix local Ollama, vLLM, OpenRouter, OpenAI, or any OpenAI-compatible provider behind a single endpoint, with real-time observability. You write the experience. Gambi is the room."

**Princípios:**
- A hero promete experiência multi-LLM (atrai público builder/indie/researcher).
- A sub-hero **lista exemplos concretos** ("isso é pra mim?" decidido em meia tela).
- A última frase **divide responsabilidade explicitamente**: app escreve a lógica, Gambi entrega o substrato. Anti-overpromise.
- Linguagem fica em inglês (consistente com landing atual; tradução PT-BR fora de escopo).
- Texto acima é **rascunho de tom**; polish exato cabe na implementação.

### D4 — Use cases canônicos (6 cards, grid 3×2)

> **Emendado em 2026-10-24** (§ 7, E9): os seis use cases seguem, mas como lista de receitas, não cards.

**Fileira A — Build with many LLMs:**
1. **Model arena** — mesmo prompt em N modelos, comparação lado a lado.
2. **Jury / judge panel** — N modelos votam/criticam/pontuam uma resposta (padrão g-eval).
3. **Draft → critique → polish chain** — cheap-then-strong em cadeia.

**Fileira B — Build experiences:**
4. **Debate club** — modelos discutem com modelo moderador.
5. **Multi-persona NPCs** — um participante por personagem com modelo + prompt próprios.
6. **LAN debate club / classroom arena** — multi-pessoa real (cada um pluga seu LLM).

**Cortados explicitamente:**
- *Capability routing*, *Local + cloud blend*, *Fallback / cost mitigation* — viram benefícios dentro dos cards ou da seção "Built for builders".
- *Multi-LLM observability dashboard* — vira card da seção "Built for builders".

**Justificativa do #6:** multi-pessoa entra como **um card entre seis**, não como pilar. Preserva honestidade do D1 (não é o uso primário) sem amputar o aspecto comunitário do produto.

### D5 — Arquitetura de informação

> **Emendado em 2026-08-16** (§ 7, E3): entra a seção `04 Layers`; install, specs e footer descem um.
>
> **Substituído em 2026-10-24** (§ 7, E8): nova ordem, com corredor de barracas e livro-caixa.
>
> **Substituído em 2026-11-06** (§ 7, E12): ordem do event display.
>
> **Substituído em 2026-12-28** (§ 7, E15): ordem do filtro de linha.

Ordem de seções (substitui a ordem atual Hero → Install → Features → How → Use Cases → Code → Footer):

1. **Hero** (problema + sub-hero + CTAs)
2. **Use Cases** (prova narrativa — 6 cards 3×2)
3. **How It Works** (rewriten: foco no que o builder ganha, não no protocolo interno)
4. **Install + Quickstart** (combinados: curl/npm/bun + 1 snippet TS curto)
5. **Built for builders** (ex-Features, reframed pra diferenciação — ver D7)
6. **Footer**

**Mudanças vs atual:**
- *Use Cases* sobe pra logo abaixo do Hero (era seção 5, vira 2).
- *Install* desce pra depois da prova (era seção 2, vira 4).
- *Code Example* funde com *Install* (não é mais seção solta).
- *Features* vira *Built for builders* com conteúdo diferente.

**Rejeitadas:**
- *Manter ordem atual e só reescrever copy* — caminho do covarde, não resolve o problema da página.
- *Hero + install rápido inline + use cases* — perde densidade da prova.

### D6 — Profundidade e formato dos cards de use case

> **Substituído em 2026-10-24** (§ 7, E9): sem cards; cada receita é título + link para o pattern.

Cada card: **título + 2-3 frases concretas** (incluindo exemplo prático e 1 linha de "como você implementa") + link **"See pattern →"** pro guia consolidado (ver D8).

**Sem código inline nos cards.** Página fica leve; quem quer código clica no link.

**Rejeitadas:**
- *Title + one-liner* — formato atual fraco.
- *Title + descrição + snippet inline em cada card* — 6 snippets na mesma rolagem cansa, vira repetitivo.
- *Title + descrição + 6 guias separados* — escopo inflado de docs.

### D7 — Seção "Built for builders" (ex-Features, 4 cards)

> **Reafirmado em 2026-08-16** (§ 7, E4): a reprovação de "gateway" vale também para a hero, que divergira na implementação.
>
> **Emendado em 2026-10-24** (§ 7, E9): a seção sai; o conteúdo vai para o livro-caixa e para os quadros de modelo e harness.

1. **Bring any provider, mix freely** — BYO + tunnel + multi-source. Credenciais ficam na máquina do participante; o hub não as vê.
2. **Real-time observability, out of the box** — eventos SSE com TTFT, duração, tokens. Sem bolt-on de Langfuse pra começar.
3. **OpenAI-compatible everywhere** — Responses API + Chat Completions. AI SDK, OpenAI SDK, curl, qualquer tool OpenAI.
4. **Many rooms, one hub** — multi-room scoping; uma sala por app/time/experimento, com participantes/roteamento/eventos próprios.

**"Local-first" e "no signup/no cloud bill"** entram como bullets na intro da seção, **não** como card próprio (commodity, não diferencial).

**Cards rejeitados:**
- *Local-first / no signup* — commodity entre self-hosted; não justifica card.
- *"Rooms, not gateways"* — formulação anterior descartada (termo "gateway flat" especificamente reprovado).

### D8 — Guia consolidado de patterns

Criar **`apps/docs/src/content/docs/guides/patterns.mdx`** com **6 seções** (uma por use case), cada uma com:
- 1-2 parágrafos de explicação
- Snippet TS curto usando o SDK
- Anchor link compatível com os cards da landing (`#model-arena`, `#jury-panel`, etc.)

O `challenges.md` original é **deletado** (conteúdo é absorvido e melhorado — o atual está raso).

### D9 — Limpeza de guias antigos

**Deletados:**
- `apps/docs/src/content/docs/guides/homelab.md` — framing de home server descartado em D1.
- `apps/docs/src/content/docs/guides/hackathon.md` — framing teatral, não corresponde ao workflow real (hackathon = frontier model + harness).
- `apps/docs/src/content/docs/guides/challenges.md` — absorvido em `patterns.mdx` (D8).

**Mantidos:**
- `quickstart.mdx`
- `custom-participant.mdx`
- `remote-providers.md`
- `ai-tools.md`
- `migrate-from-gambiarra.mdx`

`apps/docs/astro.config.mjs` precisa ter o sidebar atualizado (remover deletados, adicionar `patterns.mdx`).

### D10 — Tratamento do Gambi Agents

> **Revogado em 2026-08-16** (§ 7, E1 e E2). O texto abaixo é histórico: a landing ganha seção de camadas e o link de profundidade é `whats-next.mdx`.

**Sem teaser explícito na landing.** A direção futura fica embedada na linguagem da hero ("You write the experience. Gambi is the room." sugere que a sala pode ganhar maestro depois sem reaprender vocabulário).

**Caminho discreto:** link no footer pra `/explanation/why-gambi/` (que pode ganhar um parágrafo de "what's next" referenciando `docs/product/vision.md`) **ou** criar `apps/docs/src/content/docs/explanation/whats-next.mdx` puxando conteúdo de `docs/product/vision.md`. Decisão entre as duas variantes fica pra fase de implementação.

### D11 — Naming do produto atual: intacto

O produto continua sendo "Gambi" nesta iteração. CLI binary, npm packages (`gambi`, `gambi-sdk`, `gambi-tui`), repo, install scripts — tudo inalterado. Renomear é projeto separado, fora de escopo.

---

## 3. Não-objetivos

- Renomear pacotes, CLI ou repo
- Decidir o nome final do produto-de-hoje no contexto umbrella
- Implementar Gambi Agents (mesmo que stub)
- Adicionar autenticação ao hub
- Mudar contratos da API/SDK
- Refatorar `Hero.astro` ou `astro.config.mjs` além do necessário pro sidebar update e wiring do `Lander`
- Traduzir landing pra PT-BR
- Decidir tipografia, paleta, ilustrações, animações (responsabilidade da fase `/frontend-design` seguinte)

---

## 4. Mudanças concretas (mapa de arquivos)

**Editar:**
- `apps/docs/src/components/Lander.astro` — reorganização de seções (D5), copy nova (D3, D7), 6 cards de use case (D4 + D6).
- `apps/docs/src/content/docs/index.mdx` — atualizar `description` e `tagline` no frontmatter pra D3.
- `apps/docs/astro.config.mjs` — atualizar sidebar (remover `homelab`, `hackathon`, `challenges`; adicionar `patterns`).
- `apps/docs/src/content/docs/explanation/why-gambi.mdx` *ou* criar `apps/docs/src/content/docs/explanation/whats-next.mdx` (D10).

**Criar:**
- `apps/docs/src/content/docs/guides/patterns.mdx` — guia consolidado com 6 seções (D8).

**Deletar:**
- `apps/docs/src/content/docs/guides/homelab.md`
- `apps/docs/src/content/docs/guides/hackathon.md`
- `apps/docs/src/content/docs/guides/challenges.md`

**Antes de deletar:** rodar `grep -r "guides/homelab\|guides/hackathon\|guides/challenges"` no repo (incluindo `apps/`, `packages/`, `README.md`, `docs/`) pra mapear referências cruzadas. Atualizar links em vez de deixar quebrados.

**Verificações pós-mudança:**
- `bun run --cwd apps/docs build` (sem warnings de link quebrado).
- `bun run --cwd apps/docs dev` + smoke visual: hero, use cases (6 cards), how it works, install + snippet, built for builders (4 cards), footer.
- Confirmar links dos cards pro `patterns.mdx` (anchors funcionam).
- Confirmar nenhum 404 nos guias antigos (redirects opcional, mas grep deve garantir que ninguém mais aponta pra eles).

---

## 5. Riscos e itens em aberto

- **Texto exato dos cards** é polish, não decisão arquitetural. Os rascunhos da entrevista servem como ponto de partida; ajustes finais cabem na implementação.
- **Direção visual / estética** é responsabilidade da próxima fase (`/frontend-design`). Esta ADR não decide tipografia, paleta, layout exato, ilustrações ou animações.
- **Card "Many rooms, one hub"** pode soar fraco visualmente. Candidatos alternativos pra teste: "Multi-room hub", "Rooms with scope", "Per-app rooms". Decisão final na implementação.
- ~~**`/explanation/why-gambi.mdx` vs `/explanation/whats-next.mdx`** (D10) — depende de quanto contexto adicional cabe lá sem virar texto-frankenstein.~~ — **resolvido em 2026-08-16** (§ 7, E2): `whats-next.mdx`.
- **Links internos espalhados** podem referenciar `homelab.md`/`hackathon.md`/`challenges.md` em outros guias, no `README.md` raiz, ou em READMEs de workspace. Grep antes de deletar.
- **Conteúdo de `apps/tui/README.md` e similares** pode citar use cases descartados — fora de escopo desta ADR, mas vale grep pra catar referências quebradas.
- ~~**`docs/PLAN-landing-docs.md`** segue parcialmente válido (estrutura de pastas, design system, copy-to-clipboard). Não deletar; sobrescrever só o que esta ADR diverge.~~ — **superado em 2026-05-17:** o plano foi removido na reorg de docs; consultar git log se precisar do conteúdo histórico.

---

## 6. Implementação (próximos passos sugeridos)

1. Aprovar ADR.
2. Rodar grep pra mapear referências aos arquivos a serem deletados.
3. Criar `patterns.mdx` com as 6 seções (pode reaproveitar parágrafos do `challenges.md` original).
4. Reescrever `Lander.astro` seção por seção, na ordem do D5.
5. Atualizar `astro.config.mjs` (sidebar).
6. Deletar os 3 guias.
7. Atualizar/criar página de "what's next" do D10.
8. `bun run --cwd apps/docs build` + smoke visual.
9. Commit Conventional (`feat(docs): redesign landing problem-first` ou `docs(landing): pivot to multi-llm experiences framing`).

A fase visual/estética é tratada separadamente via `/frontend-design` (próxima invocação prevista).

---

## 7. Emendas

### 2026-08-16 — Seção de camadas, ordem do D5 e vocabulário da hero

**Origem:** ticket [#59](https://github.com/arthurbm/gambi/issues/59) do mapa de wayfinding [#58](https://github.com/arthurbm/gambi/issues/58) (repaginação da landing).
**Motivação:** a `docs/product/research-direction.md` (2026-06-17) explicitou o modelo em camadas — substrato hoje, primitivas sociais adiante — e a repaginação da landing quer refleti-lo. O D10 desta ADR proibia teaser explícito; esta emenda o revoga sob condições.

#### E1 — Revoga o D10: entra uma seção de camadas

A landing ganha uma seção dedicada às camadas, com a cebola da `research-direction.md` (simplificada para 3 faixas) como peça visual. A seção fala **no presente** sobre o que existe e marca a camada seguinte com um badge `coming soon`.

**Limites que a seção respeita:**
- Não nomeia produto futuro. "Gambi Agents" não aparece (mantém o D2: não força decisão de naming prematura).
- Não usa termo de arte na copy pública: sem "substrate", "social primitives", "room", "gateway" (ver E6).
- O "adiante" é dito por **badge**, não por prosa — a seção não explica que é pesquisa.

**Também revoga, do D2,** a rejeição a tiles "coming soon". A rejeição valia contra reorganizar a página inteira em formato umbrella com produto vazio; um badge numa faixa de diagrama não é isso. O resto do D2 (landing de produto único, brand-aware, transição aditiva) permanece.

**Rascunho de copy** (polish exato cabe na implementação):

```text
04  / layers
    What Gambi handles — and what still lands on you

    Gambi moves the messages between models. Everything about how the
    conversation actually runs is still your code.

    [ cebola: 3 faixas ]
      What you build          — arenas · debates · juries · multi-persona NPCs
      Turn-taking · shared context · models talking to models   [ coming soon ]
      One endpoint. Many models, many machines, many people.    [ today ]

    The turn-taking is your code. The shared context is your code.
    Keeping track of who said what to whom is your code. Gambi does not
    help you there — yet.

    Where this is going →   /explanation/whats-next/
```

**Enquadramento escolhido:** a seção descreve **o trabalho que hoje sobra pro leitor** (turnos, contexto compartilhado, bookkeeping), não os conceitos da camada. Quem já construiu algo multi-modelo reconhece a dor sem precisar aprender vocabulário; o "yet" mais o badge fazem o teaser sem substantivo abstrato.

**Rejeitados:** seção só-filosofia em presente puro (não entrega o "adiante" que a repaginação pede); teaser de roadmap explícito (overpromise que o D1 rejeitou); nomear "social primitives" cru (jargão de tese, ilegível pra quem chega frio).

#### E2 — Resolve o item em aberto do D10: `whats-next.mdx`

O link de profundidade aponta para **`apps/docs/src/content/docs/explanation/whats-next.mdx`** (novo, curto, puxando de `docs/product/vision.md`). `why-gambi.mdx` permanece sobre o nome apenas.

**Motivo:** o `why-gambi.mdx` hoje trata exclusivamente da origem do nome (gambi ← gambiarra) e não tem uma linha sobre camadas; enxertar ali produziria o "texto-frankenstein" que a seção 5 desta ADR já listava como risco.

**Rejeitado:** linkar `docs/product/research-direction.md` no repo — o doc se declara "intenção de pesquisa, não plano comprometido" e leitor público leria como roadmap.

**Cortável:** se o prazo apertar, a seção funciona sem link de profundidade.

#### E3 — Emenda o D5: nova ordem de seções

> **Substituída em 2026-10-24** (E8).

```text
01 Hero · 02 Use Cases · 03 How It Works · 04 Layers ·
05 Install + Quickstart · 06 Built for builders · 07 Footer
```

A seção de camadas entra **depois** da How It Works: o leitor acabou de ver onde a Gambi encaixa no stack dele, e a pergunta seguinte natural é o que existe acima disso. Preserva o princípio do D5 (prova antes de pitch) e mantém a cebola em slot de meio de página.

**Rejeitados:** logo após a hero (pede fé antes de dar prova, desfaz o D5); antes do footer (enterra a peça visual central da página).

#### E4 — Emenda o D3 e reafirma o D7: a hero não nomeia categoria

> **Emendada em 2026-10-24** (E7): o princípio segue; a frase desce para a seção de código.

```diff
-Gambi ships the gateway. You ship the experience.
+Gambi connects the models. You write what happens between them.
```

O `Lander.astro` implementado dizia "gateway", termo que o D7 já reprovava — divergência entre ADR e código corrigida aqui. "Room" também sai da primeira tela: é o vocabulário interno do produto (`gambi hub` cria salas) mas não significa nada para quem chega frio.

**Motivo estrutural:** "gateway" é plano por definição; uma página que argumenta camadas não pode se chamar gateway na primeira tela sem contradizer a seção 04 três scrolls depois. A formulação escolhida carrega a divisão de trabalho sem termo de arte nenhum.

#### E5 — Gambiarra Club fora desta iteração

> **Revogada em 2026-10-24** (E10): o clube entra como case, não como identidade do produto.

A landing **não** menciona o [Gambiarra Club](https://gambiarra.club). A menção volta quando houver exemplos concretos do que aconteceu nas edições — procedência com evidência, não link de comunidade.

#### E6 — Vocabulário interno vs. copy pública

"Substrato", "primitivas sociais" e "social-ready" são vocabulário **interno** (docs de produto e pesquisa). Não entram em copy pública. Registrado no `GLOSSARY.md` § Flagged ambiguities.

#### Impacto no mapa de arquivos (seção 4)

- `apps/docs/src/components/Lander.astro` — nova seção 04 + reordenação (E1, E3) + hero (E4). **Nota:** a repaginação em curso ([#58](https://github.com/arthurbm/gambi/issues/58)) move a landing para `apps/docs/src/pages/index.astro`; a emenda vale para onde a landing viver.
- **Criar** `apps/docs/src/content/docs/explanation/whats-next.mdx` (E2).
- `why-gambi.mdx` sai do mapa de arquivos — não é mais tocado (E2).

### 2026-10-24 — Landing da feira: participantes com harness, nova ordem e o clube como case

**Origem:** PR [#84](https://github.com/arthurbm/gambi/pull/84) (redesign da landing em torno de harness participants, direção visual "feira de letreiros", sistema em `apps/docs/DESIGN.md`), depois do PR #81, que levou board e orquestração para o [`gambiarra-lab`](https://github.com/arthurbm/gambiarra-lab).
**Motivação:** a Gambi passou a aceitar harnesses (Claude Code, Codex, OpenCode) como participantes via ACP (ADR-0006). A landing implementada no #84 já não bate com D3/E4, D4/D6, D5/E3, D7 e E5. Esta emenda registra a página como ela está e decide o que ficou em aberto.

#### E7 — Emenda o D3 e a E4: nova hero

```text
h1:   Bring your model. Bring your harness. Keep your keys.
lede: Gambi is a local-first hub for a network you trust. Each participant
      dials out to it from its own machine and shares an OpenAI-compatible
      model or a coding harness such as Claude Code, Codex, or OpenCode. The
      hub sends work down that tunnel. It never opens a connection to you.
CTAs: comando de install copiável · Quick start · Bring your harness
```

A hero passa a falar do que o participante traz e do que ele guarda, em vez da experiência multi-LLM do D3. O princípio da E4 continua valendo: a primeira tela não nomeia categoria (sem "room", sem "gateway"). A frase da E4 ("Gambi connects the models. You write what happens between them.") desce para o título da seção de código, como "Gambi connects them. You write what happens between them.". A divisão de trabalho do D3 continua na página, só que fora da hero.

**Motivo:** depois da ADR-0006, a diferença que a Gambi tem para um gateway é que modelos e harnesses chegam de máquinas diferentes, cada um pelo túnel que o dono abriu, e as credenciais não saem dessas máquinas. A hero antiga não dizia nada sobre harness nem sobre chaves.

#### E8 — Substitui o D5 e a E3: ordem de seções

```text
Canopy (nav) · Hero · Corredor de barracas · Dois tipos de barraca ·
Livro-caixa · Código + receitas · Camadas · Setup · Footer
```

1. **Corredor de barracas** (`.aisle`): uma sala de exemplo (`ABC123`) com seis barracas inventadas, três de modelo e três de harness. Escolher uma barraca mostra os frames que descem pelo túnel, o que fica na máquina da pessoa e o comando `gambi participant join` real que a coloca na sala.
2. **Dois tipos de barraca** (`.menu`): modelo e harness lado a lado, com o que cada um serve, como é escolhido, como é observado e por onde é alcançado.
3. **Livro-caixa** (`.ledger`): tabela do que vai ao hub e do que fica na máquina (`ParticipantAuthHeaders`, login do harness, a pasta do workspace), seguida do aviso "Trusted networks only".
4. **Código + receitas** (`.build`): dois snippets (modelos pelo AI SDK, harness por `client.harness.attach()`) e a lista de receitas que linka o `patterns.mdx`.
5. **Camadas** (`.layers`): as três faixas da E1. A faixa do meio usa o badge "Being explored" (no lugar do `coming soon` da E1; a faixa de baixo usa "Shipping"), aponta o `gambiarra-lab` como um dos lugares onde a camada de cima está sendo testada e linka `/explanation/whats-next/` (E2).
6. **Setup** (`.setup`): install, `gambi hub serve`, `gambi room create`, `gambi participant join --harness`.

O princípio do D5 (prova antes do pitch) continua valendo. Aqui a prova é o corredor, que mostra o túnel antes de qualquer explicação. A posição da E3 também continua: camadas depois de mostrar onde a Gambi encaixa, e não logo após a hero.

**"Room" fora da hero:** a palavra aparece no corredor ("Example room `ABC123`"), no setup (`gambi room create`) e no aviso de rede confiável. Nesses lugares ela nomeia uma coisa concreta, com código e comando. Não é o rótulo de categoria que a E4 tirou da primeira tela.

#### E9 — Emenda o D4, o D6 e o D7: cards viram receitas e livro-caixa

- Os seis use cases do D4 continuam os mesmos e na mesma ordem, mas viram uma lista de receitas ("Recipes on the board") com título e "see the pattern", apontando para as âncoras do `patterns.mdx` (D8). O card de 2–3 frases do D6 sai.
- A seção "Built for builders" do D7 sai como seção própria. O conteúdo se espalha: "Bring any provider" e "credenciais ficam na máquina" vão para o livro-caixa e para o painel "Stays at …" de cada barraca; "OpenAI-compatible everywhere" e "Real-time observability" vão para o quadro de modelos (`/responses`, `/chat/completions`, `llm.request`/`llm.complete`/`llm.error`). "Many rooms, one hub" não tem lugar na página atual.
- A reprovação de "gateway" do D7 continua valendo. A landing atual não usa o termo.

#### E10 — Revoga a E5: o Gambiarra Club entra como case

A E5 tirava o Gambiarra Club da landing até existir evidência concreta. Essa evidência agora é pública: o `gambiarra-lab` guarda os experimentos das edições (board de evento, orquestrador). A E5 cai, com um limite:

- O clube aparece **como case de uso**, não como parte da identidade do produto. A landing diz que o `gambiarra-lab` é *um* dos lugares onde a camada de cima está sendo testada e que o clube guarda ali os experimentos dos seus eventos. A página não diz que a Gambi existe para o clube, que é do clube ou que depende dele.
- "The room your club meets in", no aviso de rede confiável, fala do clube de quem lê, como exemplo de rede confiável. Não é referência ao Gambiarra Club.
- A mesma regra vale para `whats-next.mdx` e para o `PRODUCT.md`.

**Rejeitado:** tirar o clube da landing (manter a E5). O lab é público e é a única prova concreta de uso acima do hub. Escondê-lo deixaria a faixa "Being explored" sem nada para mostrar.

#### Impacto no mapa de arquivos (seção 4)

- A landing continua em `apps/docs/src/components/Lander.astro`, renderizada pelo override `apps/docs/src/components/Hero.astro`. A mudança para `apps/docs/src/pages/index.astro`, citada na nota de impacto da emenda de 2026-08-16, não aconteceu.
- `apps/docs/src/content/docs/index.mdx` já traz `tagline` e `description` alinhados à E7.
- `apps/docs/src/content/docs/explanation/whats-next.mdx` foi criado (E2), linkado a partir da faixa `.layer-above`.
- O sistema visual é o de `apps/docs/DESIGN.md`. Só a rota `/` usa esse sistema; as páginas de docs ainda usam `custom.css` (drift registrado em "Scope and Known Drift", fora desta emenda).

### 2026-11-06 — Landing do event display: visão primeiro, 1→N contra N↔N

**Origem:** a feira de letreiros do PR #84 foi lida como infantil. O dono pediu uma página mais séria e direta, que abrisse pela visão.
**Motivação:** dezenas de orquestradores já rodam muitos agents para uma pessoa só (1→N). O que quase não existe é N↔N: várias pessoas, cada uma com seus agents e modelos, trabalhando na mesma sessão sem entregar chaves nem abrir a máquina. A página passa a argumentar essa diferença.

#### E11 — Substitui a E7: hero e CTAs

```text
h1:   Agent tools are built for one person. Gambi is built for many.
lede: Each person connects the agents and models already running on their
      own machine, such as Claude Code, Codex, OpenCode, Ollama, or vLLM.
      Your app reaches all of them through one hub. Keys and logins never
      leave the machine they live on.
CTAs: comando de install copiável · Get started (único botão) · link "How it works" que desce na página
```

A hero continua sem nomear categoria (nem "room", nem "gateway"). "Agents" entra na copy pública para os harnesses, por ser a palavra que o visitante reconhece (exceção registrada no `GLOSSARY.md`). O par "Quick start" + "Bring your harness" sai: os dois levavam para fora da página sem explicar nada.

#### E12 — Substitui a E8 e a E9: ordem de seções

```text
Nav · Hero (display de anéis 1→N / N↔N) · Comparação (uma pessoa × muitas) ·
Um request de ponta a ponta (corte dos anéis + livro-caixa + aviso) ·
Exemplos selecionáveis · Código (abas) + links da documentação · Fechamento · Footer
```

1. **Display de anéis** (`lander/Display.astro`): sessão de exemplo `ABC123` com seis pessoas. A intro mostra um feixe saindo de "You" (1→N) que se abre em seis máquinas (N↔N). Clicar numa pessoa mostra o que cruza o túnel dela e o que fica em casa.
2. **Comparação** (`lander/Compare.astro`): quatro perguntas (onde os agents rodam, de quem são as chaves, onde um agent escreve, quem abre a conexão), cada uma com um mini-anel por lado.
3. **Request de ponta a ponta** (`lander/Wiring.astro`): corte dos anéis alinhado às quatro colunas (hub, app, túnel, máquina), o livro-caixa e o aviso "Trusted networks only".
4. **Exemplos** (`lander/Examples.astro`): abas Model arena, Jury panel, Debate, Draft/critique/polish e Squads, cada uma com um palco animado e um log de eventos ilustrativo. Os cinco primeiros apontam para `patterns.mdx`.
5. **Código** (`lander/CodeSection.astro`): um snippet com abas Models | Agents e links para Quick start, Bring your agent, Patterns e SDK reference. O passo a passo de setup sai da landing e fica no quick start.

#### E13 — Emenda a E10: o lab aparece sem ser citado

O exemplo "Squads" mostra a dinâmica do experimento do `gambiarra-lab` (decisão registrada antes do despacho, steerer que aceita ou devolve com motivo), marcado "Being explored" e linkado para `/explanation/whats-next/`. A landing não cita o repositório pelo nome. O lab continua citado em `whats-next.mdx`.

#### E14 — Emenda a E11: a segunda frase da hero

```text
h1 (EN):    Agent tools are built for one person. With Gambi, you build for many.
h1 (pt-BR): Agentes são feitos para uma pessoa. Com o Gambi, você constrói para muitas.
```

Troca pedida pelo dono: a segunda frase deixa de descrever o Gambi ("Gambi is built for many") e passa a falar com quem constrói nele ("With Gambi, you build for many"). O verbo direto mantém o eco "built/build" com a primeira frase; "lets you" foi considerado e descartado por amolecer a afirmação. Lede e CTAs da E11 não mudam. O cartão `og.png`, as meta descriptions e o `PRODUCT.md` acompanham a troca.

#### Impacto no mapa de arquivos (seção 4)

- A landing passa a ser composta por `apps/docs/src/components/Lander.astro` (casca) e `apps/docs/src/components/lander/*`. O override `Hero.astro` continua.
- `apps/docs/public/og.png` é o cartão de prévia de link, renderizado a partir de `apps/docs/og/card.html` e declarado em `astro.config.mjs` (`head`).
- O sistema visual está em `apps/docs/DESIGN.md` (event display). As páginas de docs ainda usam `custom.css`; a adaptação delas e a troca dos diagramas em texto por Mermaid ficam para um PR seguinte.

### 2026-12-28 — Landing do filtro de linha: um objeto conta a história

**Origem:** retorno do dono sobre o event display e sobre as rodadas de estudo que vieram depois dele. O E15 proposto no PR [#134](https://github.com/arthurbm/gambi/pull/134) não foi mergeado, então o número continuava livre.
**Motivação:** o display de anéis abria com "hub" e com jargão, e pedia que o visitante entendesse a arquitetura antes de saber o que poderia criar.

#### E15 — Substitui a E11, a E12 e a E14; emenda a E10 e a E13

**Hero (no lugar da E11 e da E14):**

```text
h1 (EN):    People and AI, together in your app.
h1 (pt-BR): Pessoas e IAs, no app que você criar.
lede (EN):  Connect your app to the agents and models people already use.
            Gambi carries requests and replies across your local network.
CTAs:       Get started (desce até o começo) · Set up with my agent (copia o prompt)
```

A primeira tela continua sem nomear categoria. A comparação 1→N contra N↔N sai da página: ela dependia de o visitante aceitar que as outras ferramentas atendem uma pessoa só.

**Conceito:** um filtro de linha brasileiro (tomadas NBR 14136), desenhado ao vivo em three.js sobre uma mesa amarela, quase preta no tema escuro. O filtro é o hub. A IA de cada pessoa é um plugue, com uma cor de fio e o nome escrito em fita crepe. O fio terra verde e amarelo vai do filtro até "Seu app", um painel em HTML que se preenche com o que cada IA devolve. Quem puxa um plugue vê a resposta ficar no app, esmaecida, porque apagá-la sugeria que o app perde o que recebeu. Ao voltar, a pessoa traz uma resposta nova. Uma legenda fixa diz qual parte é o Gambi ("O Gambi é o filtro de linha."), já que a metáfora sozinha não dizia. A gambiarra aparece como engenhosidade e é tratada a sério.

**Ordem de seções (no lugar da E12):**

```text
Nav · Hero (filtro de linha + seu app) · Quem faz o quê (pessoa, gambi, seu app) ·
O resto é ideia sua (dois exemplos para usar) · Antes de conectar (limites + perguntas) ·
Começar · Clube · Footer
```

**Sem código na landing:** hoje a maioria das pessoas pede a integração a um agente de código, então mostrar como o produto é usado vale mais do que mostrar código. Cada linha vai da pessoa ao gambi, que leva o pedido e traz a resposta, e dali ao que o app pede e recebe. O comando para entrar fica recolhido, e a API compatível com a da OpenAI aparece em uma frase.

**Exemplos:** um teste às cegas em três rodadas e um texto em que o visitante aceita ou recusa duas sugestões. Uma nota avisa que nenhuma IA é chamada. Outros padrões viram links em uma linha.

A página "Como funciona" (`/how-it-works/`) mostra o mesmo filtro como diagrama de ligação, um passo por vez. "Hub", "sala" e "túnel" são explicados ali, e é ali que fica o código.

**Clube e lab (emenda a E10 e a E13):** o Gambiarra LLM Club ganha uma seção curta no fim da página, que conta de onde vem o nome e leva para `gambiarra.club`. O limite da E10 continua: o clube não é a identidade do produto. O exemplo "Squads" da E13 sai, e a landing segue sem citar o `gambiarra-lab`.

**Rejeitado:**

- *Display de anéis:* começava pela arquitetura.
- *Personagens ilustrados:* davam à página cara de guia e não explicavam o produto.
- *Rede na hero e bancada logo abaixo:* contavam a mesma história duas vezes, com imagens sem relação entre si.
- *Ilustração tropical ou infantil, e o experimento de frevo na home:* passavam do ponto na referência regional.
- *Seção de início com vários caminhos:* confundia. Ficam um bloco de comando e um botão tracejado para o agente, com o executor.sh como referência.
- *Código na home:* ocupava o lugar da explicação de como o produto é usado.
- *Três exemplos, com um debate:* só o teste às cegas respondia ao visitante. Ficaram dois, e os dois são para usar.
- *Bloco de início todo amarelo no tema escuro:* ofuscava. No escuro, o amarelo fica na ação principal, na faixa de 8px e na aba ativa.
- *Tons pastel e soluções visuais genéricas de site de IA.*

**Consequências:**

- A landing passa a depender de `three`, carregado só quando o navegador consegue desenhar a cena. Nos outros casos, ou se a cena falhar ou demorar mais de 6 segundos, uma imagem dela ocupa o lugar e o app aparece completo.
- As imagens estáticas e o `og.png` precisam ser refeitos quando a cena muda. A receita está em `apps/docs/DESIGN.md`, seção "Stills".
- Claro e escuro têm o mesmo peso, e cada mudança na cena precisa ser conferida nos dois.

#### Impacto no mapa de arquivos (seção 4)

- `apps/docs/src/components/Lander.astro` continua sendo a casca, renderizada pelo override `Hero.astro`. Saem de `lander/` os componentes do event display: `Display`, `Compare`, `Wiring`, `Examples`, `CodeSection`, `geometry.ts` e `motion.ts`.
- Entram `lander/{Hero,Connect,Builds,Before,Start,Club,AgentButton,Copy}.astro`, `lander/hero.ts`, `lander/people.ts`, `lander/strip/`, `components/how/`, `components/Wordmark.astro`, `styles/landing.css` e `styles/how.css`.
- Entram as páginas `how-it-works.mdx` em inglês e em português.
- `apps/docs/DESIGN.md` descreve o novo sistema. As páginas de docs mantêm os tokens `--e-*`.
