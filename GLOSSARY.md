# Gambi

Gambi is a local-first hub for sharing models and harnesses across a trusted local network. This file is the glossary for the project's domain language. Use these terms exactly when writing issues, plans, ADRs, tests, or code identifiers.

## Language

### Core domain

**Hub**:
The central process (`gambi hub serve`) that holds the registry of rooms and participants and routes inference requests and harness messages.
_Avoid_: Server, gateway, broker.

**Managed hub**:
A **Hub** operated by the Gambi project instead of by the room's host, so that a room can be reached from any network rather than only from a trusted local one. Exploratory: no ADR has accepted it yet.
_In Portuguese_: **hub gerenciado**. Not "gerenciável", which reads as "a hub you can manage" and describes the hub people already run themselves.
_Avoid_: Hosted hub, remote hub, cloud hub, Gambi Cloud (see Flagged ambiguities).

**Room**:
A named scope (identified by a short `code`) that groups participants under shared defaults; every inference request targets a room.
_Avoid_: Channel, session, group.

**Participant**:
A registered entry in a room with a stable `participantId`. Each entry is a **Model participant** or a **Harness participant**. A person can register several participants on the same machine.
_Avoid_: Node, peer, agent, worker.

**Model participant**:
A participant that contributes one named model from a provider. The participant runtime calls that provider on behalf of the room.

**Provider**:
The local or remote LLM backend (Ollama, vLLM, OpenRouter, OpenAI, etc.) that the participant runtime calls. The hub never talks to the provider directly.
_Avoid_: Backend, upstream, model server (when referring to the runtime; use **Model** for the named model itself).

**Participant runtime**:
The process on a participant's machine (`gambi participant join`) that registers the participant, holds its tunnel open, and calls the provider or harness locally. Bare "runtime" in this repo means this. Each participant belongs to one runtime. Its public `runtimeId` identifies that owner across reconnections and is required to remove the participant.
_Avoid_: Client, agent, daemon.

**Model**:
A named model exposed by a provider (e.g. `llama3.1:8b`, `gpt-4.1`). Routing selects model participants by participant ID, model name, or wildcard.
_Avoid_: Engine.

### Transport

**Tunnel**:
The WebSocket connection opened by a participant to the hub, over which the hub makes typed calls into the participant runtime (`effect/rpc`): every inference request, and every message to a harness. Always participant-initiated — the hub never originates connections back. Its open or closed state is the only liveness signal a participant has. (See ADR-0003 and ADR-0007.)
_Avoid_: Socket (too generic), channel, bridge, connection (as a participant state).

**Bootstrap token**:
A single-use, 60-second token returned by participant registration that authenticates the WebSocket upgrade. Distinct from any future hub-level auth.
_Avoid_: Session token, API key.

### API surfaces

**Management plane**:
The Gambi-native HTTP surface under `/v1/*` — rooms, participants, room events, harness attach. Defined once as a contract in `@gambi/protocol`, from which the hub, the CLI, the SDK management client, and the TUI derive.
_Avoid_: Control plane (acceptable synonym but inconsistent with codebase).

**Inference plane**:
The OpenAI-compatible HTTP surface under `/rooms/:code/v1/*` — responses, chat completions, models. Consumed by apps via AI SDK, OpenAI SDK, or curl.
_Avoid_: Data plane.

**SDK management client**:
The object returned by `createClient()`; namespaced as `client.hub.*`, `client.rooms.*`, `client.participants.*`, `client.events.*`, `client.harness.*`. Distinct from the inference provider returned by `createGambi()`.
_Avoid_: SDK client (ambiguous — `createGambi()` also returns "a client").

### State

**Status**:
The one state of a participant, derived from its tunnel alone: `offline` (registered, no open tunnel), `online` (tunnel open, idle), or `busy` (the hub dispatched a request that has not ended). Every change goes through one transition table (`transitionStatus` in `@gambi/protocol`) and emits a room event. Only `online` receives routes. A participant `offline` for longer than the reconnection deadline (60 s) is removed from the room.
_Avoid_: Connection, connected (there is no separate connection state since 0.8).

**Endpoint** (provider endpoint):
The URL where a participant's provider listens (e.g. `http://127.0.0.1:11434`). Informational only on the hub side — the hub never connects to it. The participant runtime is the only thing that actually calls this URL.
_Avoid_: When you mean an HTTP path on the hub, say **route** or **HTTP endpoint** explicitly.

### Routing

**Model selector**:
The value of the `model` field in an inference request, which selects a participant. Four forms:
- `*` or `any` — any `online` participant, at random
- `model:<name>` — the first `online` participant exposing that model
- `<participantId>` — that one participant
- `<name>` — when no `online` participant has that id, the same as `model:<name>`; this is what a plain OpenAI client sends

Only `online` participants are picked. Harness participants are never picked by `*`, `any`, or a model name.

### Harness layer

**Harness**:
A runtime that turns a model into an agent: it supplies a system prompt, tools, an agentic loop, and a translation layer across models. Supported today: OpenCode, Claude Code, and Codex (plus `fake`, a test adapter). Pi is a candidate, not supported yet: the hub refuses it as a harness id. A harness runs on a person's machine, in that person's own context and authentication.
_Avoid_: Agent runtime, coding agent (too narrow), "agent" alone.

**Harness participant**:
A participant that contributes a harness to a room instead of a bare model endpoint. Usually one per person (their own OpenCode, Claude Code or Codex, under their own login); the room host may also contribute **hosted** harness participants for people who bring none. Like every participant it speaks to the hub only through its tunnel; the hub never reaches the harness directly.
_Avoid_: Agent participant, worker.

**Harness session**:
One conversation inside a harness, running in a **Workspace**, with its own native history. A harness participant may hold several. Distinct from a **Room** (which this glossary already forbids calling "session").
_Avoid_: Session (bare), thread, chat.

**Workspace**:
The folder on the participant's machine where harness sessions run. The participant can choose a folder or let the runtime create an empty one. The folder stays on that machine. Copies of its files can pass through the hub as **Artifacts**.
_Avoid_: Sandbox (implies isolation Gambi does not provide), cwd, working dir.

**Artifact**:
A snapshot of the files in a participant's **Workspace** sent as a `harness.artifact` event. Each snapshot replaces the previous one. Sessions on the same participant can share a workspace, so the event's `sessionId` does not identify which session wrote a file.

Orchestration vocabulary (orchestrator, steerer, squad, dispatch, draft, decision, challenge, return) belongs to the experiences built on top of Gambi and lives in the `CONTEXT.md` of [gambiarra-lab](https://github.com/arthurbm/gambiarra-lab). No code in this repo uses those terms.

## Relationships

- A **Hub** holds many **Rooms**.
- A **Room** contains zero-to-many **Participants**.
- A **Model participant** exposes one **Model** from one **Provider** via its **Tunnel**.
- Every inference request enters through the **Inference plane**, is routed by **Model selector** to one **Participant**, and is dispatched into that participant's **Tunnel**.
- Every operational call (create room, register participant, watch events, attach to a harness) goes through the **Management plane**.
- A **Participant** has one **Status**, derived from its **Tunnel**; it receives routes only when `online`.
- A **Harness participant** can hold several **Harness sessions**.
- A **Harness session** runs in one **Workspace**. Its **Artifacts** reach attached apps through the **Hub**.

## Example dialogue

> **Dev:** "When a **Participant** joins a **Room**, does the **Hub** call the **Provider** to check what models are available?"
> **Maintainer:** "No — the **Hub** never talks to the **Provider** directly. The **Participant** opens the **Tunnel**, and any capability detection runs on the participant side and is sent up as part of registration."

> **Dev:** "How does the hub know a **Participant** is still there?"
> **Maintainer:** "By its **Tunnel**, and nothing else. When the tunnel drops, its **Status** goes `offline`; the participant runtime reconnects by itself with the same `participantId`, and if it does not come back within 60 seconds the hub removes it from the **Room**."

> **Dev:** "If I want to send a request to a specific machine, do I use the participant ID or the model name?"
> **Maintainer:** "Use the **Participant ID** as the **Model selector**. `model:<name>`, or the bare model name, picks a participant exposing that model, whichever the hub finds first. `*` is for 'I really don't care.'"

## Flagged ambiguities

- **"Agent"** is heavily overloaded in this repo:
  - **`docs/agents/`** — files that configure engineering skills (issue tracker, triage labels, domain doc layout). Not for AI agents specifically; the folder name comes from the `setup-matt-pocock-skills` convention.
  - **"Agent-first"** — the design adjective applied to the CLI, HTTP, and SDK surfaces (ADR-0002). Means "structured for non-interactive automation," not "for AI agents specifically."
  - **"`gambi agents`"** — the future product layer described in `docs/product/vision.md`, currently out of scope. The layer is being explored in `gambiarra-lab`; nothing there is "Gambi Agents" until two experiences share a primitive.
  - _Rule_: never say just "agent" without a qualifier. Say "an automation client," "the agent-first redesign," or "Gambi Agents (the future product)."
  - _Exception (2026-11-06)_: public marketing copy (the landing, the link card) may say **agents** for coding harnesses such as Claude Code, Codex, and OpenCode, because that is the word visitors recognise. Product facts still name the concrete thing (harness participant, model endpoint), and docs keep **harness** as the canonical term.

- **"Endpoint"** is overloaded between *provider endpoint* (the participant's local URL the hub never reaches) and *HTTP endpoint / route* (a path on the hub). The codebase uses bare `endpoint` to mean **provider endpoint**. When you mean a hub route, say **route** or **HTTP endpoint** explicitly.

- **"Gambi"** refers to today's product (transport + room hub). The future umbrella brand also called "Gambi" (per ADR-0001) is *brand framing*, not a renamed product. When ambiguity matters, say **Gambi (the hub)** vs **Gambi (the brand)**.

- **"Substrate" / "social primitives"** are **internal vocabulary** — they name the two layers of the product/research model in `docs/product/research-direction.md`: the *substrate* is what Gambi ships today (hub, tunnel, routing, observability); *social primitives* is the layer above it (turn-taking, shared context, agent-to-agent interaction), still research. Use them freely in `docs/` and in design conversation. _Rule_: never in public copy (landing, docs pages, README). A reader who has not read the research doc gets nothing from either term — say the concrete thing instead ("turn-taking, shared context, models talking to models"). Ruled in ADR-0001 § 7 (E6).

- **"Runtime", "layer", "scope"** are domain words here and also construct names in libraries the code uses (for example Effect's `Runtime`, `Layer`, `Scope`). In prose, bare **runtime** means the **participant runtime**, the **harness layer** is the product layer of harness participants, and a room is a "scope" only in the plain-English sense. _Rule_: library constructs are implementation vocabulary and never get an entry in this file; when you mean one, write it as code (`Layer`, `Scope`).

- **"Hosted"** and **"remote"** are already taken, so neither names the **Managed hub**. **Hosted** qualifies a harness participant that the room host contributes for people who bring none. **Remote** in `PRODUCT.md` means another machine on the same trusted network. _Rule_: a hub operated by the project is a **Managed hub**; never "hosted hub" or "remote hub".

- **"Heartbeat"** names nothing since 0.8: the management heartbeat was removed. The tunnel's keepalive is **ping/pong**, which the hub sends; tunnel failures are "the tunnel dropped" or "the hub went silent."

