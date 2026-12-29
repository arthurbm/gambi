---
title: Arquitetura
description: As partes do Gambi, o caminho de um pedido e de uma sessão de agente, status, tempos limite e o protocolo do túnel. Para quem integra ou contribui.
---

Esta página descreve com precisão como o Gambi funciona, para quem escreve um cliente, um participante ou o próprio Gambi. Para um primeiro contato, leia [Como funciona](/pt-br/how-it-works/). Para os motivos do desenho e o que a rede precisa permitir, leia [Por que túneis](/pt-br/concepts/tunnel-first/).

## As partes

| Parte | O que é | Onde roda |
| --- | --- | --- |
| Hub | O processo que o `gambi hub serve` inicia. Ele guarda as salas, escolhe quem responde e repassa o tráfego. | Em um computador da rede |
| Sala | Um grupo de participantes com um código de seis caracteres. Todo pedido indica uma sala. | Na memória do hub |
| Participante | Uma entrada na sala: um endpoint de modelo ou um harness. Tem um ID estável. | Listado no hub |
| Runtime do participante | O processo por trás de um participante, como o `gambi participant join`. Ele mantém o túnel aberto e chama o modelo ou o harness. | No computador de quem compartilha |
| Provedor | O servidor que roda o modelo: Ollama, LM Studio, vLLM, OpenRouter. | Em qualquer lugar que o runtime alcance |
| Harness | Um programa que transforma um modelo em agente: Claude Code, Codex, OpenCode. | No mesmo computador do runtime |

O hub tem duas APIs HTTP. A **API de gerenciamento**, em `/v1`, cria salas, registra participantes, transmite eventos e carrega as sessões de agentes. A **API de inferência**, em `/rooms/:code/v1`, fala o formato da OpenAI, então clientes da OpenAI conseguem chamar os modelos. Dê a eles uma [chave fictícia](/pt-br/guides/call-models/#não-envie-sua-chave-de-verdade).

```mermaid title="Os clientes chamam o hub por HTTP. Os participantes abrem o túnel; o hub nunca inicia conexões."
flowchart LR
  ops["SDK e CLI"]
  apps["Apps e ferramentas de IA"]
  subgraph hub["Hub"]
    mgmt["API de gerenciamento<br/>/v1/* e eventos SSE"]
    inf["API de inferência<br/>/rooms/:code/v1/*"]
    reg["Túneis<br/>e roteamento"]
  end
  subgraph machine["Computador do participante"]
    rt["Runtime do participante"]
    prov[("Endpoint do modelo")]:::model
    har["Harness, ACP v1"]:::harness
  end
  ops -->|HTTP| mgmt
  apps -->|HTTP| inf
  rt ==>|abre WebSocket| reg
  rt --> prov
  rt --> har
  classDef model stroke-width:1.5px
  classDef harness stroke-width:1.5px
```

## A entrada em uma sala

1. O runtime confere o que vai compartilhar. A CLI testa o endpoint do modelo e exige que o modelo esteja na lista dele; no caso de um harness, confere se o programa está instalado e com login feito.
2. Ele se registra com `PUT /v1/rooms/:code/participants/:id`, enviando a própria versão, o perfil do participante e um `runtimeId` público que criou para si.
3. O hub confere a versão, a sala e a senha. A resposta traz o participante e um token de túnel, que vale uma vez e expira em 60 segundos.
4. O runtime abre `GET /v1/rooms/:code/participants/:id/tunnel?token=...` como WebSocket.
5. O hub marca o participante como `online` e envia uma chamada de boas-vindas.

Depois de uma queda, o runtime repete os passos 2 a 5 com os mesmos IDs. O `runtimeId` diz ao hub se uma remoção ainda se refere ao mesmo runtime.

## Um pedido a um modelo

```mermaid title="Uma requisição de inferência. As credenciais do provedor são aplicadas no computador do participante."
sequenceDiagram
  participant App as Seu app
  participant Hub
  participant RT as Runtime do participante
  participant P as Provedor
  App->>Hub: POST /rooms/:code/v1/responses
  Note over Hub: escolhe por ID do participante,<br/>nome do modelo ou *
  Hub->>RT: chamada Infer
  RT->>P: requisição HTTP com os próprios headers de auth
  P-->>RT: stream da resposta
  RT-->>Hub: status, depois partes do corpo
  Hub-->>App: stream da resposta
```

O campo `model` escolhe quem responde: um ID de participante, um nome de modelo, `model:<name>` ou `*`. Só participantes `online` são escolhidos, e `*` ou um nome de modelo nunca seleciona um harness. [Roteamento de modelo](/pt-br/reference/api/#roteamento-de-modelo) traz todas as regras, inclusive o que acontece quando um ID está ocupado e existe um modelo com o mesmo nome.

Se o app encerra a requisição, o hub cancela a chamada e o runtime aborta a requisição ao provedor. O hub faz o mesmo quando o participante fica 5 minutos sem enviar nada.

### Responses e Chat Completions

Os apps podem usar a Responses API da OpenAI, que é o padrão, ou o Chat Completions. Quando o pedido chega por Responses e o provedor só fala Chat Completions, o hub traduz. A tradução tem limites:

- Ela carrega mensagens e function tools. Um pedido que depende de uma conversa armazenada (`previous_response_id`, por exemplo) ou de outro tipo de ferramenta falha com `request_not_translatable`.
- A resposta traduzida não fica guardada em lugar nenhum. Ler, apagar ou cancelar depois falha com `response_not_stored`.

Um pedido por Chat Completions chega ao Chat Completions do provedor sem mudanças.

## Uma sessão de agente

Um app se conecta a um participante de harness pelo hub: ele escuta um stream de Server-Sent Events e envia requisições HTTP comuns. As mensagens seguem o ACP v1 (Agent Client Protocol), um protocolo JSON-RPC para conversar com agentes de código.

```mermaid title="O hub repassa mensagens ACP entre duas conexões que ele não abriu."
flowchart LR
  client["Seu app"]
  hub(("Hub")):::hub
  subgraph machine["Computador do participante"]
    rt["Runtime do participante"]
    acp["Harness<br/>processo ACP v1"]:::harness
  end
  client ==>|HTTP e SSE| hub
  rt ==>|túnel do participante| hub
  rt <-->|stdio| acp
  classDef hub stroke-width:1px
  classDef harness stroke-width:1.5px
```

- Cada mensagem viaja com o `sessionId` que o app escolheu. O hub encaminha sem ler o conteúdo.
- Todo app conectado recebe todos os eventos daquele participante. Quem se conecta depois não recebe o que já passou.
- Quando a pasta do workspace muda e fica parada por um segundo, o runtime envia uma cópia dos arquivos, até 8 MiB. Os arquivos só sobem: nenhuma chamada grava no computador do participante.
- Se o túnel cai, os apps continuam conectados. Eles recebem `harness.disconnected` e, quando o participante volta, `harness.connected`. Uma mensagem enviada nesse intervalo é recusada com `PARTICIPANT_UNREACHABLE`.

[Trabalhar com agentes](/pt-br/guides/work-with-agents/) mostra um programa completo, e [Attach de harness](/pt-br/reference/api/#attach-de-harness) lista as rotas e os eventos.

## Status do participante

O status vem do túnel e de mais nada.

| Status | Significado | Recebe pedidos a modelos |
| --- | --- | --- |
| `offline` | Registrado, sem túnel aberto | Não |
| `online` | Túnel aberto e livre | Sim |
| `busy` | Respondendo a um pedido a um modelo | Não |

Um participante responde a um pedido por vez. O hub não tem fila: um pedido que ninguém pode atender falha na hora.

Depois de 60 segundos em `offline`, o hub remove o participante da sala. O runtime continua tentando, com esperas de 1 segundo que dobram até 30, e o próximo registro o coloca de volta com o mesmo ID.

O runtime para de vez em três casos: o hub recusa a volta, outro runtime entra com o mesmo ID (o túnel fecha com o código `4001`) ou alguém remove o participante (código `4002`).

## Protocolo do túnel

O runtime abre o WebSocket. Dentro dele os papéis se invertem: o hub faz chamadas e o participante responde, pela biblioteca de RPC do [Effect](https://effect.website).

| Chamada do hub | Para quem | O que faz |
| --- | --- | --- |
| Boas-vindas | Todos | Diz que o participante está `online` e com que frequência o hub faz ping |
| Inferência | Participantes de modelo | Uma por pedido. O status e o corpo voltam em streaming; interromper a chamada aborta a requisição ao provedor |
| Eventos do harness | Participantes de harness | Um stream longo. Por ele sobem mensagens ACP, status das sessões e cópias dos arquivos |
| Enviar, abrir sessão, fechar sessão | Participantes de harness | Uma chamada por mensagem ou sessão |

O hub faz ping a cada 5 segundos e derruba o túnel quando falta uma resposta. O runtime derruba um túnel cujo hub ficou 15 segundos em silêncio.

O formato na rede pertence à biblioteca de RPC e não tem versão própria. Por isso o hub só aceita participantes da mesma minor. Trate o túnel como interno: para escrever um participante, use [`createParticipantSession()`](/pt-br/guides/custom-participant/).

## O que o hub guarda

Tudo fica na memória: as salas, os participantes e qual participante criou cada resposta armazenada. Reiniciar o hub apaga tudo, e os runtimes que tentam voltar param com `RoomNotFound`. Os eventos da sala são um stream ao vivo, sem histórico; veja [Observabilidade](/pt-br/reference/observability/).

## O que o Gambi não faz

- Ele não roda modelos nem agentes. Ele alcança os que as pessoas já têm.
- Ele não autentica ninguém. A senha da sala só controla quem entra com um modelo ou um agente; para chamá-los, não é preciso senha. Mantenha o hub em uma rede confiável, ou coloque seu próprio proxy com autenticação na frente dele.
- Ele não isola um agente. O workspace é uma pasta, e o agente pode usar o que as próprias permissões deixarem.
- Ele não decide quem fala, em que ordem, nem o que fazer com as respostas. Isso é do seu app. Veja [O que vem a seguir](/pt-br/concepts/whats-next/).
