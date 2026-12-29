---
title: Problemas comuns
description: Ache um erro pelo nome exato, código de saída ou status HTTP, com a causa e o comando que resolve. Procure aqui primeiro quando um passo falhar.
---

Esta página é para quem acabou de receber um erro, seja pessoa ou agente. Procure nela o nome exato que apareceu, como `VersionMismatch` ou `participant_busy`.

| Onde falhou | Onde está o nome |
| --- | --- |
| Um comando `gambi` | No stderr: `Error (Name): message`, quase sempre com um `Hint:`. Com `--format json`, em `error.name` |
| Uma requisição HTTP a um modelo | Em `error.code`, no corpo JSON |
| O SDK da OpenAI | Em `error.code`, no erro que ele lança. O status HTTP está em `error.status` (`status_code` em Python) |
| O AI SDK, com `createGambi()` | No texto JSON de `error.responseBody`, com o status em `error.statusCode` (`AI_APICallError`). Depois de novas tentativas, `AI_RetryError` traz os dois em `error.lastError` |
| `createClient()` | Em `error.code`, no `ClientError` que ele lança |

O código de saída de um comando `gambi` diz o que fazer em seguida:

| Código de saída | Significado | O que fazer |
| --- | --- | --- |
| `1` | Uma falha dentro do Gambi, ou um gerenciador de pacotes que falhou | Leia a mensagem e [relate o problema](#relate-um-problema) |
| `2` | O comando está errado, ou a porta está ocupada | Corrija o comando. Repetir não resolve |
| `3` | Falta algo de que ele precisa: o hub, o servidor do modelo, o login do agente | Resolva isso e tente de novo |
| `4` | O hub recusou, ou encerrou a permanência deste participante | Leia o nome do erro |

Os exemplos usam `http://192.168.1.10:3000` como hub e `ABC123` como sala. Troque os dois pelos seus.

## O comando não roda

### `gambi: command not found`

A pasta do binário não está no seu `PATH`. Para o script de instalação no Linux e no macOS:

```bash
export PATH="$HOME/.local/bin:$PATH"
gambi --version
```

Coloque a primeira linha no arquivo de inicialização do seu shell para que ela continue valendo. No Windows, abra um novo terminal. Se o Gambi não estiver instalado, veja [Instalação](/pt-br/start/installation/).

### `MissingOption`, `InvalidValue`, `UnrecognizedOption`

Código de saída `2`. A mensagem diz qual é a flag. Dois casos comuns:

- `Expected an http:// or https:// URL`: `--hub` e `--endpoint` precisam do endereço completo, como `http://192.168.1.10:3000`.
- `Expected: the environment variable NAME to be set`: `--header-env` recebe o nome de uma variável, e essa variável está vazia neste terminal.

```bash
gambi participant join --help
```

### `FlagsDoNotCombine`

Código de saída `2`. `--endpoint`, `--header` e `--header-env` são para modelos; `--workspace` é para agentes (`--harness`). Tire as que não se aplicam.

## A entrada na sala falha

### `HubUnreachable`

```text
Error (HubUnreachable): Could not reach a hub at http://localhost:3000.
```

Código de saída `3`. Nada respondeu nesse endereço. Teste a partir do computador que está entrando:

```bash
curl http://192.168.1.10:3000/v1/health
```

- **A mensagem diz `localhost`, e o hub está em outro computador.** Passe `--hub http://192.168.1.10:3000`. O `gambi hub serve` mostra `http://localhost:3000` mesmo quando os outros conseguem alcançá-lo. Para achar o endereço do computador do hub, rode nele `hostname -I` (Linux), `ipconfig getifaddr en0` (macOS) ou `ipconfig` (Windows).
- **O hub foi iniciado com `--host 127.0.0.1`.** Assim só o próprio computador o alcança. Inicie com `gambi hub serve`.
- **Funciona no computador do hub e em nenhum outro.** Um firewall bloqueia a porta 3000, ou o Wi-Fi isola os aparelhos, como fazem as redes de visitantes. Veja [O que a rede precisa permitir](/pt-br/concepts/tunnel-first/#o-que-a-rede-precisa-permitir).

### `NotAHub`

Código de saída `3`. Outra coisa respondeu nesse endereço: outro programa na mesma porta, um proxy ou um hub de versão diferente. Confira a porta e compare o `gambi --version` dos dois computadores.

### `VersionMismatch`

```text wrap
Error (VersionMismatch): This hub runs Gambi 0.8.1 and expects participants on 0.8.x; this participant runs 0.7.1.
```

Código de saída `4`, ou HTTP `409` com `VERSION_MISMATCH`. Instale neste computador a minor que a mensagem indica:

```bash
npm install -g gambi@0.8
```

Ou atualize o hub e todos os outros para a versão mais recente com `gambi self update`.

### `RoomNotFound`

Código de saída `4`, ou HTTP `404` com `ROOM_NOT_FOUND` ou `room_not_found`. O código está errado, o `--hub` aponta para outro hub ou o [hub reiniciou](#as-salas-sumiram-depois-que-o-hub-reiniciou). Veja quais salas existem:

```bash
gambi room list --hub http://192.168.1.10:3000
```

### `InvalidPassword`

Código de saída `4`, ou HTTP `401` com `INVALID_PASSWORD`. A sala tem senha, e ela falta ou está errada. Acrescente `--password <password>`.

### `EndpointUnreachable`

```text wrap
Error (EndpointUnreachable): No provider answered at http://localhost:11434.
```

Código de saída `3`. O servidor de modelos do seu próprio computador não respondeu como um. Teste nele:

```bash
curl http://localhost:11434/v1/models
```

- **Conexão recusada:** inicie o servidor, por exemplo com `ollama serve`, ou passe o endereço dele com `--endpoint`.
- **O endpoint termina em `/v1`:** tire essa parte. O Gambi já acrescenta o `/v1`, então use `http://localhost:1234`.
- **O servidor exige uma chave:** uma chave recusada parece um servidor ausente. Passe-a com `--header-env`, como em [Compartilhar um modelo](/pt-br/guides/share-a-model/).

### `ModelNotOnEndpoint`

Código de saída `3`. O nome precisa ser idêntico. O `Hint:` lista os nomes que o servidor tem. No Ollama eles incluem uma tag, como em `qwen3:8b`:

```bash
ollama list
```

### `TunnelOpenFailed`

```text wrap
Error (TunnelOpenFailed): Participant 'bibi' could not open its tunnel to the hub at http://192.168.1.10:3000.
```

Código de saída `3`. O hub respondeu por HTTP, mas o WebSocket não abriu. Em geral há um proxy ou firewall no meio bloqueando. Tente sem o proxy, ou faça com que ele encaminhe `Upgrade: websocket`. Isso também acontece quando alguém remove ou substitui o participante nesse exato momento; entre de novo.

## O compartilhamento de um agente falha

### `HarnessNotReady`

Código de saída `3`. Falta neste computador o agente, o adaptador ou o login dele. O adaptador é um pequeno programa que permite ao Gambi conversar com o agente. Rode o comando da mensagem e entre de novo:

| A mensagem começa com | Rode |
| --- | --- |
| `Codex CLI is not installed` | `npm install -g @openai/codex` |
| `The Codex ACP adapter is not installed` | `npm install -g @agentclientprotocol/codex-acp` |
| `Codex has no detected local login` | `codex login` |
| `Claude Code is not installed` | `npm install -g @anthropic-ai/claude-code` |
| `The Claude Code ACP adapter is not installed` | `npm install -g @agentclientprotocol/claude-agent-acp` |
| `Claude Code has no detected local login` | `claude auth login` |
| `OpenCode is not installed` | Veja [opencode.ai/docs](https://opencode.ai/docs) |
| `OpenCode has no detected credentials` | `opencode auth login` |

`Warning: Gambi could not confirm OpenCode credentials` não impede a entrada. Se o agente falhar depois, rode `opencode auth login` e entre de novo.

Para conferir sem entrar na sala:

```bash wrap
gambi participant join --room ABC123 --participant-id arthur --harness codex --dry-run
```

`Claude Code cannot run as a Gambi-hosted harness for third parties` vem de um app que passou `hosted: true` com `claude-code`. Cada pessoa precisa rodar o Claude Code com o próprio login.

### `HarnessStartFailed` e `HarnessFailed`

Código de saída `3`. O programa do agente não iniciou, não respondeu a tempo ou encerrou. A mensagem traz o que o programa disse. Rode o agente sozinho no mesmo computador para ver se funciona, e atualize o agente e o adaptador.

### `WorkspaceFailed`

Código de saída `2`. O Gambi não conseguiu criar a pasta de `--workspace` ou escrever nela. Escolha uma pasta sua.

## Um participante cai ou sai

### O status é `offline`

O hub não tem conexão aberta com esse participante. Veja o status de todos na sala:

```bash
curl http://192.168.1.10:3000/v1/rooms/ABC123/participants
```

O `gambi participant join` precisa continuar rodando no computador que compartilha. Se ele mostra `Lost the hub (...). Trying again in ... s`, volta sozinho quando a rede voltar. Depois de 60 segundos offline, o hub tira o participante da lista; a próxima tentativa que der certo o coloca de volta com o mesmo ID.

### `left` com `reason: "refused"`

O participante alcançou o hub de novo, e o hub recusou a volta. O erro que vem em seguida diz por quê. `RoomNotFound` significa que o [hub reiniciou](#as-salas-sumiram-depois-que-o-hub-reiniciou).

### `ParticipantReplaced`

Código de saída `4`, com `reason: "replaced"`. Outro `participant join` usou o mesmo ID na mesma sala, e o hub ficou com o mais novo. Dê a cada um o próprio `--participant-id`.

### `ParticipantRemoved`

Código de saída `4`, com `reason: "removed"`. Alguém rodou `gambi participant leave` para esse ID. Entre de novo para voltar.

### Um participante que você removeu volta

Ele estava offline, esperando para se reconectar, quando você o removeu, então nada o avisou para parar. Remova-o de novo quando estiver `online`, ou aperte Ctrl+C no computador dele.

```bash wrap
gambi participant leave --hub http://192.168.1.10:3000 --room ABC123 --participant-id bibi
```

### O agente continua rodando depois que o Gambi foi morto

Ctrl+C encerra o agente também. O `kill -9` não dá ao Gambi a chance de fazer isso. Encontre o processo do agente e pare-o na mão.

## Um pedido a um modelo falha

Comece por quem pode responder agora. O `status` é `online` para livre e `busy` para ocupado:

```bash
curl http://192.168.1.10:3000/rooms/ABC123/v1/models
```

### `model_not_found`

```text
No participant of room 'ABC123' is available for model '*'.
```

HTTP `404`. Ninguém que esteja livre corresponde ao que você pediu. Ou não há modelo conectado, ou todos que o têm estão ocupados, ou o nome é diferente do que está na lista. Agentes nunca atendem esses pedidos. O Gambi não tem fila, então espere e envie de novo.

### `participant_busy`

HTTP `409`. A IA dessa pessoa está respondendo a outro pedido. Ela atende um por vez. Tente de novo em instantes, peça `model:<name>` ou use `*` para qualquer um que esteja livre.

### `participant_offline`

HTTP `503`. O ID está na sala, mas a conexão dele caiu. Veja [O status é `offline`](#o-status-é-offline).

### `inference_not_supported`

HTTP `400`. O ID é de um agente de código, que trabalha em sessões e não atende pedidos a modelos. Veja [Trabalhar com agentes](/pt-br/guides/work-with-agents/).

### `provider_unreachable` e `provider_response_interrupted`

HTTP `502`. O participante está conectado, mas o servidor de modelos por trás dele não respondeu ou parou no meio. No computador dessa pessoa, confira se ele está rodando com `curl http://localhost:11434/v1/models`.

Quando o servidor de modelos responde com um erro próprio, como `401` para uma chave inválida, você recebe o status e o corpo dele sem mudanças.

### `participant_disconnected`

HTTP `502`. A conexão caiu durante a resposta. Envie o pedido de novo quando o participante voltar.

### `inference_timeout`

HTTP `504`. Nada chegou por 5 minutos. Um modelo grande pode ainda estar carregando. Envie antes um pedido curto a ele no próprio computador e tente de novo.

### `responses_not_supported`

HTTP `501`. O servidor de modelos não tem nem a Responses API nem o Chat Completions, então o Gambi não consegue usá-lo neste pedido. No computador daquela pessoa, confira se `--endpoint` aponta para um servidor com API compatível com a da OpenAI e entre de novo.

### `request_not_translatable`

HTTP `400`. O servidor de modelos só tem o Chat Completions, e o pedido usa uma parte da Responses API que não existe nele, como `previous_response_id`. A mensagem diz qual é o campo. Envie a conversa inteira em cada pedido, ou chame `/chat/completions`.

### `consumer_too_slow`

O app leu uma resposta em streaming devagar demais, e mais de 8 MiB se acumularam no hub. Leia o stream conforme ele chega, ou peça uma resposta sem streaming.

### O participante errado responde

O valor é tratado primeiro como ID e depois como nome de modelo. Se `bibi` está ocupada e outra pessoa compartilha um modelo chamado `bibi`, é ele quem responde. Dê aos participantes IDs que não sejam nomes de modelo. Um nome de modelo escolhe o primeiro participante livre que o tenha. Veja [Roteamento de modelo](/pt-br/reference/api/#roteamento-de-modelo).

### As respostas demoram

Acompanhe a sala enquanto envia um pedido:

```bash wrap
gambi events watch --hub http://192.168.1.10:3000 --room ABC123 --format ndjson
```

Em `llm.complete`, um `ttftMs` alto indica que o modelo demorou a começar, muitas vezes porque estava carregando. Um `tokensPerSecond` baixo indica que o computador é lento para esse modelo.

## Uma sessão de agente falha

### `PARTICIPANT_UNREACHABLE`

HTTP `409`. O participante do agente está offline. Continue conectado, espere o `harness.connected` e envie de novo.

### `NOT_A_HARNESS_PARTICIPANT`

HTTP `409`. Esse ID compartilha um modelo. Chame-o como em [Chamar modelos](/pt-br/guides/call-models/).

### `HARNESS_SESSION_NOT_OPEN`

HTTP `409`. Abra a sessão antes de enviar uma mensagem, e use o mesmo `sessionId` nos dois.

### O agente para e não diz nada

Ele pode estar pedindo permissão. Agentes enviam uma mensagem `session/request_permission` e esperam a resposta, e o Gambi a repassa ao seu app sem responder. Mostre cada `harness.message` para vê-la e depois responda a ela, ou mude as permissões do próprio agente. Confira também se você enviou o pedido depois do `harness.connected`: eventos anteriores não são repetidos.

### Os arquivos não chegam

Olhe o terminal de quem compartilha o agente. Cada cópia gera uma linha como `Sent artifact v2 (3 files, watch).`

- **Nenhuma linha:** o agente escreveu fora da pasta compartilhada, ou a pasta ainda não ficou parada por um segundo.
- **`Sent no artifact (tooLarge, watch).`** Em JSON, `artifact_skipped`. A cópia tem mais de 8 MiB, e o Gambi nunca envia só uma parte. Arquivos binários contam cerca de um terço a mais que o tamanho no disco, porque viajam em base64. Tire os arquivos grandes de lá.
- **A linha aparece, e o app não recebeu nada:** o app se conectou depois. Conecte-se antes de enviar a tarefa.
- **O app filtra os arquivos pelo próprio `sessionId`:** o `harness.artifact` traz o ID da sessão que o Gambi abriu quando o agente iniciou. Não filtre arquivos por sessão.
- **Falta um arquivo:** `.git`, `node_modules`, `.gambi.json` e links simbólicos nunca são enviados.
- **O app recebeu `harness.dropped`:** ele leu devagar demais e perdeu eventos. O próximo `harness.artifact` traz a pasta inteira de novo.

Arquivos que não são texto chegam com `encoding: "base64"`.

## O hub tem um problema

### `PortInUse`

```text wrap
Error (PortInUse): Port 3000 is already in use on 0.0.0.0. Stop the process that holds it or choose another port.
```

Código de saída `2`. Muitos projetos web também usam a porta 3000. Escolha outra e use-a em todos os endereços:

```bash
gambi hub serve --port 3001
```

### As salas sumiram depois que o hub reiniciou

As salas só existem enquanto o hub roda. Crie uma nova, envie o novo código a todos e peça que entrem de novo:

```bash
gambi room create --hub http://192.168.1.10:3000 --name "Workshop"
```

### `NO_HUBS_FOUND` ou `NO_ROOMS_FOUND`

A descoberta não achou nada na rede. O hub só se anuncia quando você pede:

```bash
gambi hub serve --mdns
```

Os dois computadores precisam estar na mesma rede, com a porta UDP 5353 aberta. Se ainda falhar, passe o endereço do hub diretamente. Nada mais no Gambi depende da descoberta.

### O navegador mostra um erro de CORS ou de conteúdo misto

O hub aceita requisições de qualquer origem. Para um erro de CORS, procure um proxy que remove os headers ou um hub que não está rodando. No caso de conteúdo misto (mixed content), a página está em `https://` e o hub em `http://`; abra o app por `http://` na rede local, ou chame o hub a partir do servidor do app.

## Relate um problema

Junte três coisas:

```bash
gambi --version
gambi hub serve --log-level debug
```

- o erro completo, com o `request_id`, se houver
- as linhas do log do hub com esse ID, no stderr
- o que você rodou, e em qual sistema

Depois [abra uma issue](https://github.com/arthurbm/gambi/issues). Tire as senhas e as chaves antes.
