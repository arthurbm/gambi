```
 ██████╗  █████╗ ███╗   ███╗██████╗ ██╗
██╔════╝ ██╔══██╗████╗ ████║██╔══██╗██║
██║  ███╗███████║██╔████╔██║██████╔╝██║
██║   ██║██╔══██║██║╚██╔╝██║██╔══██╗██║
╚██████╔╝██║  ██║██║ ╚═╝ ██║██████╔╝██║
 ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝╚═════╝ ╚═╝
```

<div align="center">

**People and AI, together in your app.**

[![npm version](https://img.shields.io/npm/v/gambi-sdk)](https://www.npmjs.com/package/gambi-sdk)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Bun](https://img.shields.io/badge/Bun-1.5.0-black?logo=bun&logoColor=white)](https://bun.sh)
[![Turborepo](https://img.shields.io/badge/Turborepo-2.x-ef4444?logo=turborepo&logoColor=white)](https://turbo.build/repo)
[![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-Compatible-000000?logo=vercel&logoColor=white)](https://sdk.vercel.ai)

</div>

Gambi lets an app use AI that people run on their own computers. Bibi has Qwen in Ollama. Arthur has Codex, with his own login. Each connects with one command, and your app can ask either one for something and get the answer back.

It works like a power strip: people plug in the AI they already use, and your app reaches all of it through one address.

```text
 Bibi's computer                                       Your app
 Qwen in Ollama ─────┐                             ┌── asks a model for a name
                     ├──▶  Gambi hub, room ABC123 ◀┤
 Codex, his login ───┘     one computer            └── asks an agent for a file
 Arthur's computer         on your network
```

- **Each person** connects an AI and keeps it. The model, the API keys, and the login stay on their computer.
- **Gambi** takes your app's request to the right AI and brings the answer back. It needs no GPU.
- **Your app** decides what to ask, whom to ask, and what to do with the answer. Voting, turns, reviews, and screens are your code.

> [!WARNING]
> Use Gambi only on a network you trust. The hub has no login: anyone who can reach it can create rooms, use the models, and give tasks to the agents. Never expose it to the internet without your own proxy and authentication in front of it.

[How it works, one connection at a time](https://gambi.sh/how-it-works/) · [Documentation](https://gambi.sh/start/introduction/) · [Em português](https://gambi.sh/pt-br/)

## Install

Linux and macOS:

```bash
curl -fsSL https://gambi.sh/install | bash
```

Windows:

```powershell
irm https://gambi.sh/install.ps1 | iex
```

Or with a package manager: `npm install -g gambi` or `bun add -g gambi`. Check it with `gambi --version`.

Everyone who connects needs the same minor version as the hub, which means the same first two numbers: any `0.8.x` works with any other `0.8.x`. [Installation](https://gambi.sh/start/installation/) covers updating and uninstalling.

## First request, on one computer

You need a model that is already running. This uses [Ollama](https://ollama.com) with `qwen3:8b`; use a name that `ollama list` shows.

1. Start the hub and leave it running:

   ```bash
   gambi hub serve --host 127.0.0.1
   ```

2. In a second terminal, create a room. It prints a code such as `ABC123`:

   ```bash
   gambi room create --name "My room"
   ```

3. Connect the model, and leave this running too:

   ```bash
   gambi participant join \
     --room ABC123 \
     --participant-id bibi \
     --model qwen3:8b \
     --no-specs
   ```

4. In a third terminal, ask it something:

   ```bash
   curl http://127.0.0.1:3000/rooms/ABC123/v1/chat/completions \
     -H "Content-Type: application/json" \
     -d '{
       "model": "bibi",
       "messages": [{ "role": "user", "content": "Suggest a short name for an AI meetup." }]
     }'
   ```

The answer is in `choices[0].message.content`.

To let other people in, start the hub without `--host`. They add `--hub http://192.168.1.10:3000`, with the address of the hub's computer, to the join command. The [Quick start](https://gambi.sh/start/quickstart/) has the details. LM Studio, vLLM, OpenRouter, and other OpenAI-compatible servers work too: see [Share a model](https://gambi.sh/guides/share-a-model/).

## Bring a coding agent

Claude Code, Codex, and OpenCode can join a room with the login already on your computer. Codex and Claude Code need a small adapter, and Gambi names the command to install it. Give the agent a new, empty folder.

When a file in the folder changes, Gambi sends a copy of the whole folder to the hub, including files that were there before, such as a `.env`. The folder does not lock the agent in, and apps in the room can approve what it asks to do on your computer.

```bash
mkdir gambi-workshop &&
gambi participant join \
  --hub http://192.168.1.10:3000 \
  --room ABC123 \
  --participant-id arthur \
  --harness codex \
  --workspace ./gambi-workshop \
  --no-specs
```

Gambi starts a new agent process. Conversations you had open stay out of the room.

[Share a coding agent](https://gambi.sh/guides/bring-your-harness/) has the setup for each one and the terms that apply to Claude Code.

## Build an app

**Ask models** with the OpenAI library you already use, or with the SDK and the Vercel AI SDK. For the OpenAI library, create a separate client with the base URL `http://192.168.1.10:3000/rooms/ABC123/v1` and `apiKey: "gambi"`, or any placeholder. Always set the placeholder: without it the library sends the real key from your environment to the hub, unencrypted.

```bash
npm install gambi-sdk ai
```

```ts
import { generateText } from "ai";
import { createGambi } from "gambi-sdk";

const gambi = createGambi({
  hubUrl: "http://192.168.1.10:3000",
  roomCode: "ABC123",
});

const { text } = await generateText({
  model: gambi.participant("bibi"), // or gambi.model("qwen3:8b"), or gambi.any()
  prompt: "Suggest a short name for an AI meetup.",
});

console.log(text);
```

**Give tasks to agents** through `createClient()`: open a session, send a request, follow the messages, and receive the files. [Work with agents](https://gambi.sh/guides/work-with-agents/) has a complete program.

A participant answers one model request at a time, and Gambi keeps no queue. Your app handles an answer such as `participant_busy` or `participant_offline`. [Several AIs together](https://gambi.sh/guides/patterns/) has code for an arena, a jury, and a debate.

## Hand it to your agent

Your coding agent can set Gambi up, join someone's room, or add Gambi to a project. Copy the instructions from [With your agent](https://gambi.sh/start/with-your-agent/). Every page of the docs is also plain Markdown at its address plus `.md`, and [`llms.txt`](https://gambi.sh/llms.txt) lists them all.

## Documentation

| You want | Read |
| --- | --- |
| Every command, flag, and exit code | [CLI reference](https://gambi.sh/reference/cli/) |
| Every function of `gambi-sdk` | [SDK reference](https://gambi.sh/reference/sdk/) |
| Every HTTP route, event, and error | [API reference](https://gambi.sh/reference/api/) |
| To follow what happens in a room | [Observability](https://gambi.sh/reference/observability/), or the [`gambi-tui`](apps/tui/README.md) dashboard |
| Why the connection goes this way | [Why tunnels](https://gambi.sh/concepts/tunnel-first/) and [Architecture](https://gambi.sh/concepts/architecture/) |
| To fix an error | [Common issues](https://gambi.sh/troubleshooting/common-issues/) |
| Where the project is going | [What's next](https://gambi.sh/concepts/whats-next/) |

## The name

Gambi is short for *gambiarra*, Brazilian Portuguese for making things work with what you have. That is how members of the [Gambiarra LLM Club](https://gambiarra.club/), in Recife, run AI at home and try Gambi out at their meetups. Their experiments live in [gambiarra-lab](https://github.com/arthurbm/gambiarra-lab).

## Development

You need [Bun](https://bun.sh).

```bash
bun install
bun run dev                          # run the hub from source
bun run dev:cli -- <subcommand>      # run any other CLI command
bun run dev:docs                     # run the docs site
bun run dev:monitor                  # run the terminal dashboard
bun run check-types
bun x ultracite fix                  # format before committing
```

| Folder | What it holds |
| --- | --- |
| [`packages/protocol`](packages/protocol) | The contracts between the hub, the participants, and the clients |
| [`packages/core`](packages/core) | The hub and the participant runtime |
| [`packages/cli`](packages/cli) | The `gambi` command |
| [`packages/sdk`](packages/sdk) | `gambi-sdk` |
| [`apps/tui`](apps/tui) | `gambi-tui` |
| [`apps/docs`](apps/docs) | gambi.sh |

[AGENTS.md](AGENTS.md) has the project's rules and points to the internal docs, and [the validation matrix](docs/reference/validation.md) says which tests to run for each area.

## License

[MIT](LICENSE)
