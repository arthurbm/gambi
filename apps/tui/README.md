# gambi-tui

A terminal dashboard for [Gambi](https://gambi.sh), which lets an app use AI that people run on their own computers. Use it to watch a room while people connect: who is there, who is answering, and how fast.

It can also start a hub, create a room, and connect a model from your computer. To share a coding agent or to write scripts, use the [`gambi` command](https://www.npmjs.com/package/gambi).

## Install

Needs [Bun](https://bun.sh).

```bash
bun add -g gambi-tui
```

## Use

```bash
gambi-tui                                   # hub on this computer, port 3000
gambi-tui --hub http://192.168.1.10:3000    # hub on another computer
```

| Key | Screen | What it does |
| --- | --- | --- |
| `h` | Hub | Start or stop a hub on this computer |
| `c` | Create Room | Create a room and get its code |
| `j` | Join Room | Connect a model from this computer |
| `l` | List Rooms | See the rooms of the hub |
| `m` | Monitor | Follow participants, requests, and metrics live |
| `q` | | Quit |

Your last hub address, model address, and participant ID are saved in `~/.gambi/config.json`.

To connect a model or run a hub for others, use the same minor version of `gambi-tui` as everyone's `gambi`: any `0.8.x` works with any other `0.8.x`.

The hub has no authentication. Use it only on a network you trust.

## Start it from your own program

```typescript
import { startTUI } from "gambi-tui";

await startTUI({ hubUrl: "http://localhost:3000" });
```

This also needs Bun.

## Learn more

- [Quick start](https://gambi.sh/start/quickstart/)
- [Observability](https://gambi.sh/reference/observability/): the events and metrics the dashboard shows
- [Common issues](https://gambi.sh/troubleshooting/common-issues/)

Built with [OpenTUI](https://github.com/anomalyco/opentui).

## License

MIT
