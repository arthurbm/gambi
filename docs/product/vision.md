# Gambi Agents

[Product and research](./README.md) · **Status** — Exploration order agreed on 2026-12-12. The shape of a future product is open.

**Open question** — Which group activities need a dedicated experience after developers have tried Gambi in tools they already use?

This document records the future direction discussed for `gambi agents` and how it relates to the current Gambi product.

## What Gambi Is Today

Today, Gambi lets applications use models and coding harnesses contributed by people on a trusted network.

Current responsibilities:

- room lifecycle
- participant registration
- tunnel-backed connectivity between hub and participant
- OpenAI-compatible room inference endpoints
- harness sessions, messages and workspace artifacts for applications attached to a harness participant
- operational events and baseline observability

The application decides what people and their tools do together. Connecting a harness starts a process on the contributor's machine. It does not import an existing conversation or give the application a personal agent's memories.

## Order of exploration

Agreed on 2026-12-12. This sequence guides experiments. Each step can stand on its own.

1. **Make Gambi easy to use from an application.** Let one developer try the full exchange on one machine, then connect another person's model or harness. A reference application should make it easy to see which parts Gambi provides and which parts the developer wrote.
2. **Try an integration with a tool people already use.** For example, could someone ask a colleague's agent for a second opinion from their own editor? Test what the colleague needs to see, approve, limit and revoke. A connector such as MCP is one option to investigate. The current hub has no built-in authorization for this.
3. **Consider a dedicated interface if the experiment reveals a gap.** Identify a specific group activity that existing tools make difficult. Prototype it in [gambiarra-lab](https://github.com/arthurbm/gambiarra-lab) before deciding whether it warrants a product.

### Where the application takes over

The hub can carry a request and return a contribution without knowing whether that contribution is a review, a vote or a verse. The application chooses who speaks, which context to share and how people decide. Collaboration can happen at different times. Keeping a record of the group's decisions and resuming a harness after a failure are separate questions. Durable execution remains open.

Two questions for experiments:

- **Consent.** What is the smallest contribution someone can authorize for one task? A group might need a recommendation without access to the agent's other conversations or files. Today, attached clients receive events for the whole harness participant. See the [attach contract](../reference/contracts.md#harness-attach).
- **Isolation.** Does the group need to run a shared result, or does a contributor need to isolate the harness itself? A sandbox for a preview only addresses the first case. A Workspace is a directory. Isolation would require a separate execution boundary. An application could test an external adapter such as [OpenCore's Sandbox SDK](https://sandbox-sdk.app/docs) without changing the hub's access to participants. See [ADR-0006](../adr/0006-harness-participants-over-acp.md).

## What Gambi Agents Could Become

`gambi agents` could sit one layer above the current hub and coordinate work across agents from different providers and runtimes.

Potential characteristics:

- agents backed by different providers or local models
- agents contributed by different people
- shared rooms or networks for collaboration
- stronger identity, capability, and workload semantics than a plain LLM endpoint
- richer tracing and lineage across multi-agent work

In product terms, the current Gambi hub is the infrastructure substrate. `gambi agents` would be an orchestration layer above it.

## Relationship To The Current Plan

This vision does not change the current tunnel-first plan. It reinforces it.

Reasons:

- tunnel-first participation removes the requirement that an agent provider be publicly reachable on the network
- keeping `responses` as the default protocol aligns the current transport with the modern OpenAI-compatible surface that agent runtimes are moving toward
- baseline observability now creates the event and metric contract needed later for agent-level tracing
- keeping the hub narrowly focused avoids mixing orchestration concerns into the core transport too early

## What Should Stay Out Of Scope Now

The current project should not yet absorb:

- agent scheduling
- workflow graphs
- shared memory abstractions
- task delegation semantics
- multi-agent planning
- identity and trust models for agent-to-agent collaboration

Those belong to a future layer. If they are introduced too early, the current hub becomes harder to reason about and harder to keep compatible with plain OpenAI-compatible tools.

## Practical Guidance

Near-term decisions should preserve a clean path upward:

- keep the hub protocol and management plane explicit
- treat participants as transport endpoints, not as full agent runtimes
- keep observability request-centric and room-centric
- avoid direct-network assumptions between hub and participant
- prefer additive metadata that can later describe richer capabilities

## Short Product Thesis

Gambi connects applications to models and coding harnesses that people contribute from their machines.

`gambi agents` could become the orchestration fabric built on top of that base.

The layer above is being explored, without commitment to its shape, in
[`gambiarra-lab`](https://github.com/arthurbm/gambiarra-lab): club experiments
that consume `gambi` and `gambi-sdk` from outside. A primitive graduates toward
`gambi agents` only when two experiences share it (ADR-0006, revision
2026-10-24). Meira et al.'s patterns are a reference there, not a spec.

## Related

- [Landing direction](./landing.md) — how to explain the current product to developers.
- [Market notes](../research/managed-agents-landscape.md) — comparisons and open questions about existing tools.
- [`research-direction.md`](./research-direction.md) — exploratory research/TCC framing that builds on the `gambi agents` layer: Gambi as the practical substrate for social experiences between LLMs, validated through the Gambiarra LLM Club.
