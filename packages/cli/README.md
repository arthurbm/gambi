# gambi

The command-line program of [Gambi](https://gambi.sh). Gambi lets an app use AI that people run on their own computers: someone shares a model from Ollama, someone else shares Codex or Claude Code, and the app sends requests to them through one address on the local network.

With this command you run the hub in the middle, create rooms, and connect your own AI to a room.

## Install

```bash
npm install -g gambi
# or
bun add -g gambi
```

The package downloads the binary for your system: Linux and macOS (x64, arm64) or Windows (x64). To install without a package manager, see [Installation](https://gambi.sh/start/installation/).

## Try it on one computer

You need a model that is already running, such as `qwen3:8b` in Ollama. Run each command in its own terminal, and replace `ABC123` with the code the second one prints.

```bash
gambi hub serve --host 127.0.0.1
```

```bash
gambi room create --name "My room"
```

```bash
gambi participant join --room ABC123 --participant-id bibi --model qwen3:8b --no-specs
```

```bash
curl http://127.0.0.1:3000/rooms/ABC123/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model": "bibi", "messages": [{"role": "user", "content": "Say hello."}]}'
```

## Join someone's room

They give you the address of the hub and the code of the room. Share a model:

```bash
gambi participant join --hub http://192.168.1.10:3000 --room ABC123 \
  --participant-id bibi --model qwen3:8b --no-specs
```

Or a coding agent, in a new, empty folder. Gambi sends copies of the files in that folder to the hub, including any that were already there, such as a `.env`. Apps in the room can approve what the agent asks to do on your computer.

```bash
mkdir gambi-workshop &&
gambi participant join --hub http://192.168.1.10:3000 --room ABC123 \
  --participant-id arthur --harness codex --workspace ./gambi-workshop --no-specs
```

Press Ctrl+C to leave. API keys and logins stay on your computer.

## In scripts and agents

- `--format json` or `ndjson` gives structured output. It is the default outside a terminal.
- `--no-interactive` never asks a question.
- `--dry-run` checks before acting.
- Exit codes: `2` wrong usage, `3` something is unreachable or missing, `4` the hub refused.

## Security

The hub has no authentication. Use it only on a network you trust, and never expose it to the internet without your own protection in front of it.

## Documentation

- [Quick start](https://gambi.sh/start/quickstart/)
- [CLI reference](https://gambi.sh/reference/cli/)
- [Common issues](https://gambi.sh/troubleshooting/common-issues/)
- [All pages, for agents](https://gambi.sh/llms.txt)

To call a room from TypeScript or JavaScript, use [`gambi-sdk`](https://www.npmjs.com/package/gambi-sdk).

## Contributing

The source is in [`packages/cli`](https://github.com/arthurbm/gambi/tree/main/packages/cli). That workspace is private: a release builds this package and one `gambi-<os>-<arch>` package per platform from it, and copies this file into the first.

## License

MIT
