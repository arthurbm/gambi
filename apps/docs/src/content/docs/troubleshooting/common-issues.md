---
title: Common issues
description: Find an error by its exact name, exit code, or HTTP status, with its cause and the command that fixes it. Search here first when a step fails.
---

This page is for whoever just got an error, person or agent. Search it for the exact name you see, such as `VersionMismatch` or `participant_busy`.

| Where it failed | Where the name is |
| --- | --- |
| A `gambi` command | On stderr: `Error (Name): message`, usually with a `Hint:`. With `--format json`, in `error.name` |
| An HTTP request to a model | In `error.code` of the JSON body |
| The OpenAI SDK | In `error.code` of the error it throws. The HTTP status is in `error.status` (`status_code` in Python) |
| The AI SDK, with `createGambi()` | In the JSON text of `error.responseBody`, with the status in `error.statusCode` (`AI_APICallError`). After retries, `AI_RetryError` has them in `error.lastError` |
| `createClient()` | In `error.code` of the `ClientError` it throws |

The exit code of a `gambi` command says what to do next:

| Exit code | Meaning | What to do |
| --- | --- | --- |
| `1` | A failure inside Gambi, or a package manager that failed | Read the message, then [report it](#report-a-problem) |
| `2` | The command is wrong, or the port is taken | Fix the command. Repeating it will not help |
| `3` | Something it needs is missing: the hub, the model server, the agent's login | Fix that, then try again |
| `4` | The hub refused, or ended this participant's stay | Read the name of the error |

The examples use `http://192.168.1.10:3000` as the hub and `ABC123` as the room. Replace both with yours.

## The command does not run

### `gambi: command not found`

The folder with the binary is not on your `PATH`. For the install script on Linux and macOS:

```bash
export PATH="$HOME/.local/bin:$PATH"
gambi --version
```

Add the first line to your shell's startup file to keep it. On Windows, open a new terminal. If Gambi is not installed, see [Installation](/start/installation/).

### `MissingOption`, `InvalidValue`, `UnrecognizedOption`

Exit code `2`. The message names the flag. Two common ones:

- `Expected an http:// or https:// URL`: `--hub` and `--endpoint` need the full address, as in `http://192.168.1.10:3000`.
- `Expected: the environment variable NAME to be set`: `--header-env` takes the name of a variable, and that variable is empty in this terminal.

```bash
gambi participant join --help
```

### `FlagsDoNotCombine`

Exit code `2`. `--endpoint`, `--header`, and `--header-env` are for models; `--workspace` is for agents (`--harness`). Remove the ones that do not belong.

## Joining a room fails

### `HubUnreachable`

```text
Error (HubUnreachable): Could not reach a hub at http://localhost:3000.
```

Exit code `3`. Nothing answered at that address. Check from the computer that is joining:

```bash
curl http://192.168.1.10:3000/v1/health
```

- **The message says `localhost`, and the hub is on another computer.** Pass `--hub http://192.168.1.10:3000`. `gambi hub serve` prints `http://localhost:3000` even when others can reach it. To find the address of the hub's computer, run `hostname -I` (Linux), `ipconfig getifaddr en0` (macOS), or `ipconfig` (Windows) there.
- **The hub was started with `--host 127.0.0.1`.** Then only its own computer can reach it. Start it with `gambi hub serve`.
- **It works on the hub's computer and nowhere else.** A firewall is blocking port 3000, or the Wi-Fi keeps devices apart, as guest networks do. See [What the network must allow](/concepts/tunnel-first/#what-the-network-must-allow).

### `NotAHub`

Exit code `3`. Something else answered at that address: another program on the same port, a proxy, or a hub of a different version. Check the port, and compare `gambi --version` on both computers.

### `VersionMismatch`

```text wrap
Error (VersionMismatch): This hub runs Gambi 0.8.1 and expects participants on 0.8.x; this participant runs 0.7.1.
```

Exit code `4`, or HTTP `409` with `VERSION_MISMATCH`. Install the minor version the message names on this computer:

```bash
npm install -g gambi@0.8
```

Or update the hub and everyone else to the latest release with `gambi self update`.

### `RoomNotFound`

Exit code `4`, or HTTP `404` with `ROOM_NOT_FOUND` or `room_not_found`. The code is wrong, `--hub` points at another hub, or the [hub restarted](#rooms-disappeared-after-the-hub-restarted). See which rooms exist:

```bash
gambi room list --hub http://192.168.1.10:3000
```

### `InvalidPassword`

Exit code `4`, or HTTP `401` with `INVALID_PASSWORD`. The room has a password, and it is missing or wrong. Add `--password <password>`.

### `EndpointUnreachable`

```text wrap
Error (EndpointUnreachable): No provider answered at http://localhost:11434.
```

Exit code `3`. The model server on your own computer did not answer as one. Test it there:

```bash
curl http://localhost:11434/v1/models
```

- **Connection refused:** start the server, for example `ollama serve`, or pass its address with `--endpoint`.
- **The endpoint ends in `/v1`:** remove it. Gambi adds `/v1` itself, so use `http://localhost:1234`.
- **The server needs a key:** a refused key looks the same as no server. Pass it with `--header-env`, as in [Share a model](/guides/share-a-model/).

### `ModelNotOnEndpoint`

Exit code `3`. The name must match exactly. The `Hint:` lists the names the server has. Ollama names include a tag, as in `qwen3:8b`:

```bash
ollama list
```

### `TunnelOpenFailed`

```text wrap
Error (TunnelOpenFailed): Participant 'bibi' could not open its tunnel to the hub at http://192.168.1.10:3000.
```

Exit code `3`. The hub answered over HTTP, but the WebSocket did not open. A proxy or firewall in between is usually blocking it. Try without the proxy, or make it forward `Upgrade: websocket`. It also happens when someone removes or replaces the participant at that same moment; join again.

## Sharing an agent fails

### `HarnessNotReady`

Exit code `3`. The agent, its adapter, or its login is missing on this computer. An adapter is a small program that lets Gambi talk to the agent. Run the command in the message, then join again:

| Message starts with | Run |
| --- | --- |
| `Codex CLI is not installed` | `npm install -g @openai/codex` |
| `The Codex ACP adapter is not installed` | `npm install -g @agentclientprotocol/codex-acp` |
| `Codex has no detected local login` | `codex login` |
| `Claude Code is not installed` | `npm install -g @anthropic-ai/claude-code` |
| `The Claude Code ACP adapter is not installed` | `npm install -g @agentclientprotocol/claude-agent-acp` |
| `Claude Code has no detected local login` | `claude auth login` |
| `OpenCode is not installed` | See [opencode.ai/docs](https://opencode.ai/docs) |
| `OpenCode has no detected credentials` | `opencode auth login` |

`Warning: Gambi could not confirm OpenCode credentials` does not stop the join. If the agent then fails, run `opencode auth login` and join again.

To check without joining:

```bash wrap
gambi participant join --room ABC123 --participant-id arthur --harness codex --dry-run
```

`Claude Code cannot run as a Gambi-hosted harness for third parties` comes from an app that passed `hosted: true` with `claude-code`. Each person has to run Claude Code with their own login.

### `HarnessStartFailed` and `HarnessFailed`

Exit code `3`. The agent's program did not start, did not answer in time, or ended. The message carries what the program said. Run the agent by itself on the same computer to see if it works, and update the agent and its adapter.

### `WorkspaceFailed`

Exit code `2`. Gambi could not create or write to the folder in `--workspace`. Choose a folder you own.

## A participant drops or ends

### The status is `offline`

The hub has no open connection to that participant. See every status in the room:

```bash
curl http://192.168.1.10:3000/v1/rooms/ABC123/participants
```

`gambi participant join` must still be running on the computer that shares. If it shows `Lost the hub (...). Trying again in ... s`, it comes back alone once the network does. After 60 seconds offline the hub takes the participant off the list; the next successful attempt puts it back with the same ID.

### `left` with `reason: "refused"`

The hub was reached again and refused the return. The error that follows says why. `RoomNotFound` means the [hub restarted](#rooms-disappeared-after-the-hub-restarted).

### `ParticipantReplaced`

Exit code `4`, with `reason: "replaced"`. Another `participant join` used the same ID in the same room, and the hub kept the newer one. Give each one its own `--participant-id`.

### `ParticipantRemoved`

Exit code `4`, with `reason: "removed"`. Someone ran `gambi participant leave` for this ID. Join again to return.

### A participant you removed comes back

It was offline and waiting to reconnect when you removed it, so nothing told it to stop. Remove it again once it is `online`, or press Ctrl+C on its own computer.

```bash wrap
gambi participant leave --hub http://192.168.1.10:3000 --room ABC123 --participant-id bibi
```

### The agent is still running after Gambi was killed

Ctrl+C stops the agent too. `kill -9` gives Gambi no chance to do it. Find the agent's process and stop it by hand.

## A model request fails

Start with who can answer now. `status` is `online` for free and `busy` for occupied:

```bash
curl http://192.168.1.10:3000/rooms/ABC123/v1/models
```

### `model_not_found`

```text
No participant of room 'ABC123' is available for model '*'.
```

HTTP `404`. Nobody who is free matches what you asked for. Either no model is connected, everyone who has it is busy, or the name differs from the one in the list. Agents never answer these requests. Gambi does not queue, so wait and send it again.

### `participant_busy`

HTTP `409`. That person's AI is answering another request. It takes one at a time. Try again shortly, ask for `model:<name>`, or use `*` for anyone who is free.

### `participant_offline`

HTTP `503`. The ID is in the room, but its connection is down. See [The status is `offline`](#the-status-is-offline).

### `inference_not_supported`

HTTP `400`. The ID belongs to a coding agent, which works in sessions instead of answering model requests. See [Work with agents](/guides/work-with-agents/).

### `provider_unreachable` and `provider_response_interrupted`

HTTP `502`. The participant is connected, but the model server behind it did not answer or stopped halfway. On that person's computer, check that it is running with `curl http://localhost:11434/v1/models`.

When the model server answers with its own error, such as `401` for a bad key, you get its status and body unchanged.

### `participant_disconnected`

HTTP `502`. The connection dropped during the answer. Send the request again once the participant is back.

### `inference_timeout`

HTTP `504`. Nothing arrived for 5 minutes. A large model may still be loading. Send it one short request on its own computer first, then try again.

### `responses_not_supported`

HTTP `501`. The model server has neither the Responses API nor Chat Completions, so Gambi cannot use it for this request. On that person's computer, check that `--endpoint` points at a server with an OpenAI-compatible API, then join again.

### `request_not_translatable`

HTTP `400`. The model server has only Chat Completions, and the request uses a part of the Responses API that does not exist there, such as `previous_response_id`. The message names the field. Send the whole conversation in each request, or call `/chat/completions`.

### `consumer_too_slow`

The app read a streamed answer too slowly, and more than 8 MiB piled up on the hub. Read the stream as it arrives, or ask for an answer without streaming.

### The wrong participant answers

An ID is tried first and a model name second. If `bibi` is busy and someone else shares a model called `bibi`, that one answers. Give participants IDs that are not model names. A model name picks the first free participant that has it. See [Model routing](/reference/api/#model-routing).

### Answers are slow

Watch the room while you send a request:

```bash wrap
gambi events watch --hub http://192.168.1.10:3000 --room ABC123 --format ndjson
```

In `llm.complete`, a high `ttftMs` means the model took long to start, often because it was loading. A low `tokensPerSecond` means the computer is slow for that model.

## An agent session fails

### `PARTICIPANT_UNREACHABLE`

HTTP `409`. The agent's participant is offline. Stay attached and wait for `harness.connected`, then send again.

### `NOT_A_HARNESS_PARTICIPANT`

HTTP `409`. That ID shares a model. Call it as in [Call models](/guides/call-models/).

### `HARNESS_SESSION_NOT_OPEN`

HTTP `409`. Open the session before you send a message, and use the same `sessionId` in both.

### The agent stops and says nothing

It may be asking for permission. Agents send a `session/request_permission` message and wait for the answer, and Gambi passes it to your app without answering. Print every `harness.message` to see it, then reply to it or change the agent's own permission settings. Also check that you sent the request after `harness.connected`: earlier events are not replayed.

### Files do not arrive

Look at the terminal of the person sharing the agent. Each copy prints a line such as `Sent artifact v2 (3 files, watch).`

- **No line at all:** the agent wrote outside the shared folder, or the folder has not been still for one second yet.
- **`Sent no artifact (tooLarge, watch).`** In JSON, `artifact_skipped`. The copy has more than 8 MiB, and Gambi never sends part of it. Binary files count about a third more than their size on disk, because they travel as base64. Move the large files out.
- **The line is there, and the app received nothing:** the app attached later. Attach before you send the task.
- **The app filters files by its own `sessionId`:** `harness.artifact` carries the ID of the session Gambi opened when the agent started. Do not filter files by session.
- **One file is missing:** `.git`, `node_modules`, `.gambi.json`, and symbolic links are never sent.
- **The app received `harness.dropped`:** it read too slowly and lost events. The next `harness.artifact` has the whole folder again.

Files that are not text arrive with `encoding: "base64"`.

## The hub has a problem

### `PortInUse`

```text wrap
Error (PortInUse): Port 3000 is already in use on 0.0.0.0. Stop the process that holds it or choose another port.
```

Exit code `2`. Many web projects also use port 3000. Choose another, and use it in every address:

```bash
gambi hub serve --port 3001
```

### Rooms disappeared after the hub restarted

Rooms exist only while the hub runs. Create a new one, send everyone the new code, and have them join again:

```bash
gambi room create --hub http://192.168.1.10:3000 --name "Workshop"
```

### `NO_HUBS_FOUND` or `NO_ROOMS_FOUND`

Discovery found nothing on the network. The hub announces itself only when you ask it to:

```bash
gambi hub serve --mdns
```

Both computers must be on the same network, with UDP port 5353 open. If it still fails, pass the hub's address directly. Nothing else in Gambi needs discovery.

### The browser reports a CORS or mixed content error

The hub accepts requests from any origin. For a CORS error, look at a proxy that removes the headers, or a hub that is not running. For mixed content, the page is on `https://` and the hub is on `http://`; open the app over `http://` on the local network, or call the hub from the app's server.

## Report a problem

Collect three things:

```bash
gambi --version
gambi hub serve --log-level debug
```

- the full error, with its `request_id` if there is one
- the hub's log lines with that ID, from stderr
- what you ran, on which system

Then [open an issue](https://github.com/arthurbm/gambi/issues). Remove passwords and keys first.
