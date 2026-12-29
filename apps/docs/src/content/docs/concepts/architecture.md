---
title: Architecture
description: The parts of Gambi, how a request and an agent session travel, participant status, timeouts, and the tunnel protocol. For contributors and integrators.
---

This page is the precise description of how Gambi works, for people who write a client, a participant, or Gambi itself. For a first look, read [How it works](/how-it-works/). For the reasons behind the design and what the network must allow, read [Why tunnels](/concepts/tunnel-first/).

## The parts

| Part | What it is | Runs on |
| --- | --- | --- |
| Hub | The process `gambi hub serve` starts. It keeps the rooms, chooses who answers, and relays traffic. | One computer on the network |
| Room | A group of participants with a six-character code. Every request names a room. | The hub's memory |
| Participant | One entry in a room: a model endpoint or a harness. It has a stable ID. | Listed on the hub |
| Participant runtime | The process behind a participant, such as `gambi participant join`. It holds the tunnel open and calls the model or the harness. | The computer of whoever shares |
| Provider | The server that runs the model: Ollama, LM Studio, vLLM, OpenRouter. | Anywhere the runtime can reach |
| Harness | A program that turns a model into an agent: Claude Code, Codex, OpenCode. | The same computer as the runtime |

The hub has two HTTP APIs. The **management API** under `/v1` creates rooms, registers participants, streams events, and carries agent sessions. The **inference API** under `/rooms/:code/v1` speaks the OpenAI format, so OpenAI clients can call models. Give them a [placeholder key](/guides/call-models/#keep-your-real-key-out).

```mermaid title="Clients call the hub over HTTP. Participants open the tunnel; the hub never dials out."
flowchart LR
  ops["SDK and CLI"]
  apps["Apps and AI tools"]
  subgraph hub["Hub"]
    mgmt["Management API<br/>/v1/* and SSE events"]
    inf["Inference API<br/>/rooms/:code/v1/*"]
    reg["Tunnels<br/>and routing"]
  end
  subgraph machine["Participant's computer"]
    rt["Participant runtime"]
    prov[("Model endpoint")]:::model
    har["Harness, ACP v1"]:::harness
  end
  ops -->|HTTP| mgmt
  apps -->|HTTP| inf
  rt ==>|opens WebSocket| reg
  rt --> prov
  rt --> har
  classDef model stroke-width:1.5px
  classDef harness stroke-width:1.5px
```

## Joining a room

1. The runtime checks what it will share. The CLI probes a model endpoint and requires the model to be listed there; for a harness, it checks that the program is installed and logged in.
2. It registers with `PUT /v1/rooms/:code/participants/:id`, sending its version, the profile of the participant, and a public `runtimeId` it created for itself.
3. The hub checks the version, the room, and the password. It answers with the participant and a tunnel token that works once and expires in 60 seconds.
4. The runtime opens `GET /v1/rooms/:code/participants/:id/tunnel?token=...` as a WebSocket.
5. The hub marks the participant `online` and sends a welcome call.

After a drop, the runtime repeats steps 2 to 5 with the same IDs. The `runtimeId` tells the hub whether a removal still refers to the same runtime.

## A model request

```mermaid title="One inference request. Provider credentials are applied on the participant's computer."
sequenceDiagram
  participant App as Your app
  participant Hub
  participant RT as Participant runtime
  participant P as Provider
  App->>Hub: POST /rooms/:code/v1/responses
  Note over Hub: choose by participant ID,<br/>model name, or *
  Hub->>RT: Infer call
  RT->>P: HTTP request with its own auth headers
  P-->>RT: response stream
  RT-->>Hub: status, then body chunks
  Hub-->>App: response stream
```

The `model` field chooses who answers: a participant ID, a model name, `model:<name>`, or `*`. Only `online` participants are chosen, and `*` or a model name never picks a harness. [Model routing](/reference/api/#model-routing) has every rule, including what happens when an ID is busy and a model has the same name.

If the app closes the request, the hub cancels the call and the runtime aborts its request to the provider. The hub does the same when the participant sends nothing for 5 minutes.

### Responses and Chat Completions

Apps can use the OpenAI Responses API, which is the default, or Chat Completions. When a request comes through Responses and the provider only speaks Chat Completions, the hub translates it. The translation has limits:

- It carries messages and function tools. A request that needs a stored conversation (`previous_response_id`, for example) or another kind of tool fails with `request_not_translatable`.
- The translated answer is stored nowhere. Reading, deleting, or cancelling it later fails with `response_not_stored`.

A Chat Completions request reaches the provider's Chat Completions as it is.

## An agent session

An app attaches to a harness participant through the hub: it listens to a Server-Sent Events stream and sends plain HTTP requests. The messages follow ACP v1 (Agent Client Protocol), a JSON-RPC protocol for talking to coding agents.

```mermaid title="The hub relays ACP messages between two connections it did not open."
flowchart LR
  client["Your app"]
  hub(("Hub")):::hub
  subgraph machine["Participant's computer"]
    rt["Participant runtime"]
    acp["Harness<br/>ACP v1 process"]:::harness
  end
  client ==>|HTTP and SSE| hub
  rt ==>|participant tunnel| hub
  rt <-->|stdio| acp
  classDef hub stroke-width:1px
  classDef harness stroke-width:1.5px
```

- Each message travels with the `sessionId` the app chose. The hub forwards it without reading what it says.
- Every attached app receives every event of that participant. Nothing is replayed to one that attaches late.
- When the workspace folder changes and then stays still for one second, the runtime sends a copy of its files, up to 8 MiB. Files only go up: no call writes on the participant's computer.
- If the tunnel drops, attached apps stay attached. They receive `harness.disconnected`, then `harness.connected` when the participant is back. A message sent in between is refused with `PARTICIPANT_UNREACHABLE`.

[Work with agents](/guides/work-with-agents/) shows a complete program, and [Harness attach](/reference/api/#harness-attach) lists the routes and events.

## Participant status

The status comes from the tunnel and nothing else.

| Status | Meaning | Receives model requests |
| --- | --- | --- |
| `offline` | Registered, with no open tunnel | No |
| `online` | Tunnel open and free | Yes |
| `busy` | Answering a model request | No |

A participant answers one model request at a time. The hub keeps no queue: a request that nobody can take fails at once.

After 60 seconds `offline`, the hub removes the participant from the room. Its runtime keeps trying, waiting 1 second and doubling up to 30, and its next registration adds it again under the same ID.

The runtime stops for good in three cases: the hub refuses its return, another runtime joins with the same ID (the tunnel closes with code `4001`), or someone removes the participant (code `4002`).

## Tunnel protocol

The runtime opens the WebSocket. Inside it the roles are inverted: the hub makes calls and the participant answers them, over the RPC library of [Effect](https://effect.website).

| Call from the hub | Sent to | What it does |
| --- | --- | --- |
| Welcome | Everyone | Says the participant is `online` and how often the hub pings |
| Inference | Model participants | One per request. The status and body stream back; interrupting the call aborts the provider request |
| Harness events | Harness participants | One long stream. ACP messages, session status, and file snapshots go up through it |
| Send, open session, close session | Harness participants | One call per message or session |

The hub pings every 5 seconds and drops the tunnel when an answer is missing. The runtime drops a tunnel whose hub has been silent for 15 seconds.

The wire format belongs to the RPC library and has no version of its own. That is why the hub accepts only participants of its own minor version. Treat the tunnel as internal: to write a participant, use [`createParticipantSession()`](/guides/custom-participant/).

## What the hub keeps

Everything is in memory: rooms, participants, and which participant created each stored response. Restarting the hub clears it all, and runtimes that try to return stop with `RoomNotFound`. Room events are a live stream with no history; see [Observability](/reference/observability/).

## What Gambi does not do

- It does not run models or agents. It reaches the ones people already have.
- It does not authenticate anyone. A room password only controls who can join with a model or an agent; calling them needs no password. Keep the hub on a trusted network, or put your own proxy and authentication in front of it.
- It does not isolate an agent. The workspace is a folder, and the agent can use whatever its own permissions allow.
- It does not decide who speaks, in what order, or what to do with the answers. That is your app. See [What's next](/concepts/whats-next/).
