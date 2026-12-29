# gambi-sdk

[![npm version](https://img.shields.io/npm/v/gambi-sdk)](https://www.npmjs.com/package/gambi-sdk)
[![npm downloads](https://img.shields.io/npm/dm/gambi-sdk)](https://www.npmjs.com/package/gambi-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

The TypeScript and JavaScript library of [Gambi](https://gambi.sh). Gambi lets an app use AI that people run on their own computers: someone shares a model from Ollama, someone else shares Codex or Claude Code, and your app sends requests to them through one address on the local network.

This package is for the app. You also need a hub, the program in the middle, and a room with someone connected to it. The [Quick start](https://gambi.sh/start/quickstart/) sets both up on one computer with the [`gambi` command](https://www.npmjs.com/package/gambi).

## Install

```bash
npm install gambi-sdk ai
# or
bun add gambi-sdk ai
```

`ai` is the [Vercel AI SDK](https://ai-sdk.dev/), used to ask models. Leave it out if you only manage rooms or work with agents.

## Ask a model

```ts
import { createGambi } from "gambi-sdk";
import { generateText } from "ai";

const gambi = createGambi({
  roomCode: "ABC123",
  hubUrl: "http://192.168.1.10:3000",
});

const { text } = await generateText({
  model: gambi.participant("bibi"), // or gambi.model("qwen3:8b"), or gambi.any()
  prompt: "Suggest a short name for an AI meetup.",
});

console.log(text);
```

The helpers return AI SDK 6 models (`LanguageModelV3`) and default to the OpenAI Responses API; `gambi.chatCompletions.*` uses Chat Completions. Aborting a request cancels it on the other person's computer too.

A participant answers one request at a time, and nothing is queued. Handle HTTP `404 model_not_found` (nobody is free), `409 participant_busy`, and `503 participant_offline`. More in [Call models](https://gambi.sh/guides/call-models/).

## Give a task to a coding agent

A shared Codex, Claude Code, or OpenCode works in sessions. `client.harness` opens one, sends messages in the ACP v1 format, and streams back what the agent says and copies of the files in its folder. (The API calls a coding agent a *harness*.)

```ts
import { createClient } from "gambi-sdk";

const client = createClient({ hubUrl: "http://192.168.1.10:3000" });
const sessionId = crypto.randomUUID();

await client.harness.openSession("ABC123", "arthur", sessionId);
```

[Work with agents](https://gambi.sh/guides/work-with-agents/) has the complete program: attach, wait for `harness.connected`, send the task, read the answer, and close the session.

## Manage rooms

```ts
import { ClientError, createClient } from "gambi-sdk";

const client = createClient({ hubUrl: "http://192.168.1.10:3000" });

const { room } = await client.rooms.create({ name: "Demo" });
const participants = await client.participants.list(room.code);

for await (const event of client.events.watch(room.code)) {
  console.log(event.type); // "room.snapshot", "participant.online", "llm.complete", ...
}
```

Methods return the value itself and reject with a `ClientError` whose `code` names the failure (`ROOM_NOT_FOUND`, `VERSION_MISMATCH`, `HUB_UNREACHABLE`, `NOT_A_HUB`, ...).

Pass a non-empty `runtimeId` in every `client.participants.register(roomCode, participantId, input)`. To remove a participant, pass its listed owner to `client.participants.remove(roomCode, participantId, runtimeId)`. If ownership has changed, the call rejects with `PARTICIPANT_OF_ANOTHER_RUNTIME` (HTTP 409).

## Host a hub or a participant (Bun only)

```ts
import { createClient } from "gambi-sdk";
import { createHub } from "gambi-sdk/hub";
import { createParticipantSession } from "gambi-sdk/participant";

const hub = await createHub({ port: 3000 });
const { room } = await createClient({ hubUrl: hub.url }).rooms.create({ name: "Demo" });

const session = await createParticipantSession({
  hubUrl: hub.url,
  roomCode: room.code,
  participantId: "bibi",
  nickname: "Bibi",
  model: "qwen3:8b",
  endpoint: "http://localhost:11434",
  authHeaders: { Authorization: `Bearer ${process.env.PROVIDER_TOKEN}` }, // never leave this machine
  onLifecycle: (event) => console.log(event.type), // connected, reconnecting, left
});

await session.leave();
await hub.close();
```

The participant opens a tunnel to the hub and reconnects after a network drop. `createHarnessParticipantSession()` does the same for a local harness, running it in a workspace folder and sending snapshots to attached clients. When the hub removes a connected participant, `session.ended` resolves with `{ reason: "removed" }`. When the session's own `leave()` ends it, the reason is `stopped`. Calling `leave()` after `removed` or `replaced` preserves that reason.

## Entries

| Entry | Exports | Runs on |
| --- | --- | --- |
| `gambi-sdk` | `createGambi()`, `createClient()`, `ClientError` | Node and Bun |
| `gambi-sdk/discovery` | `discoverHubs()`, `discoverRooms()`, `resolveGambiTarget()`, `DiscoveryError` | Node and Bun |
| `gambi-sdk/hub` | `createHub()`, `HubError` | Bun only |
| `gambi-sdk/participant` | `createParticipantSession()`, `createHarnessParticipantSession()`, `createLocalDirectoryWorkspace()`, `probeProvider()`, `runFakeAcpAgent()`, `MAX_ARTIFACT_BYTES`, `ParticipantError` | Bun only |

Each entry is a separate file: importing one never loads another. Every function returns a `Promise` (or an async iterable), and every entry exports the TypeScript types of what it returns.

A participant hosted with `gambi-sdk/participant` must run the same minor version of Gambi as the hub it joins. Upgrade the SDK and the hub together.

## Find a hub on the network

```ts
import { createGambi } from "gambi-sdk";
import { resolveGambiTarget } from "gambi-sdk/discovery";

const target = await resolveGambiTarget({ roomCode: "ABC123", timeoutMs: 1500 });
const gambi = createGambi({ hubUrl: target.hubUrl, roomCode: target.roomCode });
```

The hub has to be started with `gambi hub serve --mdns`. `createGambi()` and `createClient()` never search on their own.

## Documentation

- [SDK reference](https://gambi.sh/reference/sdk/): every option, method, event, and error code
- [Call models](https://gambi.sh/guides/call-models/) and [Work with agents](https://gambi.sh/guides/work-with-agents/)
- [Several AIs together](https://gambi.sh/guides/patterns/): arena, jury, debate
- [HTTP API](https://gambi.sh/reference/api/): the routes behind the SDK
- [Custom participant](https://gambi.sh/guides/custom-participant/): share a model from your own program
- [Common issues](https://gambi.sh/troubleshooting/common-issues/)
- [All pages, for agents](https://gambi.sh/llms.txt)

## Security

The hub has no built-in authentication. Anyone who can reach it can use the models and agents in its rooms. Run it only on a trusted network, or behind your own proxy and authentication.

## License

MIT
