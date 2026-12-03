---
item: 2026-11-26-agentic-factories
date: 2026-11-26
origin: research-agentic-factories.md, the research notes of the study session (copied unchanged below)
---

# Research: agentic software factories (Horthy, Tan, "12 factory" doc, 2026 market)

Researched 2026-11-26. Confidence: [V] = checked against a primary source; [S] = secondary sources only; [M] = from prior knowledge, not re-checked this session.

## TL;DR
- The "12 Factory App" the owner means is almost certainly **Dex Horthy's "12 practices for a software factory that doesn't ship slop"**. He gave it as a talk, **"A software factory needs pressure in both directions,"** at AI Engineer CODE 2026 (NYC) on **2026-11-12**, where he co-launched the **No AI Slop Manifesto** (slopmanifesto.com). Horthy now works at **Factory**, which acquired HumanLayer on 2026-11-04.
- Horthy published **no canonical written "12-factor" page** for it. The talk transcript only clearly enumerates about 10 practices. Chinese press coverage (2026-11-25) gives a full list of 12, and items 11–12 of that list closely mirror the manifesto's resolutions.
- **Lauren Tan (poteto)** is confirmed: formerly Netflix and Meta, on the React Compiler core team, then Cursor (pstack lives in cursor/plugins), now at xAI/SpaceX on Grok Bot. Her talk at the same conference (2026-11-11) was "All Code Is Slop (Except Mine)." Her central claim is that trust comes before parallelism. She rejects the word "factory" in favour of a "Michelin kitchen."

---

## 1. Dex Horthy (HumanLayer, now Factory)

### 12-Factor Agents [V]
Source: https://github.com/humanlayer/12-factor-agents (published around April 2025; repo last pushed around September 2025)
1. Natural Language to Tool Calls: turn user intent into structured tool calls.
2. Own your prompts: no framework-hidden prompts; treat them as code.
3. Own your context window: decide exactly what the model sees and in what format.
4. Tools are just structured outputs: a tool call is JSON that your code executes.
5. Unify execution state and business state: keep a single source of truth for where the agent is.
6. Launch/Pause/Resume with simple APIs: agents are resumable processes.
7. Contact humans with tool calls: human approval or input is just another tool.
8. Own your control flow: your code drives the loop, interrupts and approvals.
9. Compact Errors into Context Window: feed errors back concisely so the agent self-heals; cap retries.
10. Small, Focused Agents: keep each agent to 3–20 steps with narrow scope.
11. Trigger from anywhere, meet users where they are: Slack, email, webhooks, cron.
12. Make your agent a stateless reducer: (state, event) -> next state.
- Appendix "Factor 13": pre-fetch all the context you might need.

### Advanced Context Engineering for Coding Agents (ACE) [V]
Source: https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md (about August 2025). Talk: "No Vibes Allowed: Solving Hard Problems in Complex Codebases," AI Engineer CODE 2025 (November/December 2025), https://ai.engineer/talks/rmvDxxNubIg-context-engineering-for-complex-codebases

### Later writings
- **"Why Software Factories Fail (or: harness engineering is not enough)"**, around July 2026 [V]: https://raw.githubusercontent.com/humanlayer/advanced-context-engineering-for-coding-agents/main/wsff.md
  - Maintainability is a model-training problem; more loops will not fix it.
  - Lights-off factories break down on hard bugs.
  - Front-load alignment in three layers: product review, system architecture, program design.
  - Build in vertical slices.
  - Review specs with the future reviewer.
  - Aim for fewer, better PRs.
  - Read the code.
  - Addy Osmani cites the talk version: https://addyosmani.com/blog/software-factories/ (2026-07-20).
- **RPI evolved into QRSPI / "CRISPY"** in 2026 [S]. The flow becomes Questions, Research, Spec (design discussion of about 200 lines), Plan, Implement, with an explicit outline step. Horthy observed that most of the 10k+ users of the RPI prompts ran them wrong. Sources: https://www.zenml.io/llmops-database/evolving-ai-coding-agent-workflows-from-research-plan-implement-to-crispy and https://cussid-huaz.github.io/agent-brain/concepts/ai/qrspi/
- **SlopCodeBench write-ups** in the ACE repo (benchmarking new models for code-quality regression) [V, file names only].
- **Podcast** "High Leverage" ep. 12, "The limits of lights-out coding" [S]: https://www.heavybit.com/library/podcasts/high-leverage/ep-12-the-limits-of-lights-out-coding-with-dexter-horthy
- **Podcast** "AI that works: Applying 12-Factor Principles to Coding Agent SDKs" (2026-01-13): https://boundaryml.com/podcast/2026-01-13-applying-12-factor-principles-to-coding-agent-sdks

### Product
- HumanLayer: originally an SDK for human-in-the-loop approvals, then **CodeLayer**, an IDE / orchestrator for Claude Code sessions built around the RPI workflow.
- Core open-sourced under Apache-2.0 on 2026-10-23.
- **Acquired by Factory on 2026-11-04** [S, consistent across many outlets]. Horthy and Kyle Mistele joined Factory. They plan to add multiplayer features: shared workstreams and comments on plans and design docs. Coverage: https://thenewstack.io/?p=22842922 and https://x.com/dexhorthy/status/2118034430543417382

### Key Horthy principles (synthesis)
1. **Context is the only lever** (ACE, about 2025-08). LLMs are stateless, so optimize context for correctness, then completeness, then size, then trajectory. Wrong information is worse than missing information, which is worse than noise.
2. **Research → Plan → Implement** (ACE, 2025-08), later **QRSPI** (2026). Separate understanding from deciding from typing.
3. **Frequent intentional compaction** (ACE). Distill progress into files or artifacts and restart fresh sessions from them.
4. **Stay out of the "dumb zone"** (CODE 2025 talk). Target 40–60% context utilization; quality degrades past about 40%.
5. **Subagents are for context control, not role-play** (ACE). A fresh window searches and returns a compact, structured summary.
6. **High-leverage review** (ACE). A bad line of research means thousands of bad lines; a bad plan, hundreds; bad code, one. Review research and plans first.
7. **Review exists for mental alignment** across the team, not just to catch defects (ACE).
8. **Specs and plans become primary artifacts** (ACE, citing Sean Grove's "The New Code" talk).
9. **Plan in proportion to rework cost** (wsff, around 2026-07; CODE 2026). Settle schemas and interfaces early, vertical slices, fewer and better PRs.
10. **Harness engineering is not enough** (wsff). Unattended models erode maintainability, so humans stay in the outer loop and read code.
11. **Forward pressure plus backpressure** (CODE 2026, 2026-11-12). Route work in automatically; agents, tests, linters and CI improve output before any human sees it.
12. **Anti-slop** (2026-11-12). The producer owns the intent and quality of what they send. The goal is return on human attention, not PRs or agent count.

---

## 2. Lauren Tan ("poteto") [V identity]
- GitHub https://github.com/poteto. Bio: "Software Engineer @xai-org & @react compiler core team." Organizations: reactjs, anysphere (Cursor), xai-org.
- Background, per https://ai.engineer/speakers/lauren-tan:
  - Led Studio Programming engineering at Netflix.
  - At Meta, prototyped React Server Components in Relay.
  - Did the React Compiler analysis rewrite and co-announced React Compiler 1.0 in October 2025.
  - Now builds Grok Bot (xAI's desktop agent app) at SpaceX/xAI; listed as "SpaceX Super Intelligence."
  - Created **pstack**, an agent-skills plugin: https://github.com/cursor/plugins/tree/main/pstack
- Note: some secondary sites misgender her or misspell the name as "Potato." Identity confidence is high.

### Work in 2026
- **X post, about 2026-09-21**, "how do you trust your agents' work more?": https://x.com/poteto/status/2111133080526495985 (paywalled to the fetcher; content known via summaries).
- **Livestream with Matt Pocock, 2026-10-02**, "shipping 1,000s of PRs a month at SpaceX": https://www.youtube.com/watch?v=MN9dGgmLyso
- **Talk "All Code Is Slop (Except Mine)"**, AI Engineer CODE 2026 main stage, **2026-11-11**: https://www.youtube.com/watch?v=O_zcc6Xl12g
  - Reported 11k PRs a month by the team with about 0.5% reverted [S].

### Her principles [S, consistent across 5+ summaries]
1. **Trust before parallelism.** Go deep with one agent until you trust it, then parallelize. More agents without trust just produce more slop.
2. **The codebase is the agent's memory.** Agents copy what exists, so delete tech debt and ban workaround comments.
3. **Make the shortcut the correct path.** Agents take shortcuts, so design APIs and types so the easy thing is right.
4. **Put each correction in the strongest layer that can hold it.** Her "trust pyramid," strongest to weakest:
   - (1) codebase and architecture make the mistake impossible
   - (2) static analysis: lint, types, compiler, CI
   - (3) verification skills: run, test, screenshot
   - (4) prose: rules, AGENTS.md, skills
   - (5) human review, the most expensive and least scalable layer
5. **Every repeated correction becomes a deterministic check**, such as a lint rule or a type. A line in AGENTS.md cannot be enforced.
6. **Verification is the key skill.** Agents must run and check their own work. She uses TLA+ for user flows and Lean proofs for a library.
7. **Move deterministic work into code** and leave only judgment to the model. Skills become thin wrappers over tools and shrink as models improve.
8. **Skills are written-down process.** Mine your own transcripts for them, and choose words carefully because agents latch onto terms.
9. **The engineer's job is building the environment**: context, not control, like a good manager.
10. **Inner loop plus outer loop.**
    - The inner loop codes toward intent.
    - The outer loop takes triggers from Slack, Linear or X.
    - Put a queue between them so you can spot patterns.
11. **Review by sampling at scale.** When mistakes repeat, fix the environment rather than the PR.
12. **Verifiability bounds autonomy.** Hard-to-verify domains and one-way doors stay human.
13. **"Michelin kitchen," not "factory"**: craft and quality, not volume.

Secondary summaries:
- https://redreamality.com/blog/lauren-tan-poteto-trust-before-parallel/ (2026-10-05)
- https://xiaohu.ai/en/article/lauren-tan-agent-code-quality/
- https://postgrok.com/sources/2026-10-05-youtube-poteto-software-factory

Horthy referenced "Lauren" in his talk, for the point that most factory practice is old engineering practice.

---

## 3. The "12 Factory App" document: candidates

### Most likely: Dex Horthy, "12 practices for an AI software factory" / "12 Rules for a Software Factory That Doesn't Ship Slop"
- Talk title: **"A software factory needs pressure in both directions"**
- Event: AI Engineer CODE 2026, Day 2 main stage, **2026-11-12**
- Talk page: https://ai.engineer/code/2026/talks/dexter-horthy
- Video: https://www.youtube.com/watch?v=y9JtCCZP2MQ&t=29748s (re-upload id -NFMsM2y0Vk)
- Transcript: https://ai.engineer/api/code/reading-download/transcripts/dexter-horthy.md
- No standalone written doc or repo found. The full list of 12 below comes from Wall Street CN / NetEase coverage dated 2026-11-25 (https://www.163.com/dy/article/LCITPFDR05198NMR.html). The transcript itself labels only "number two" and clearly covers practices 1–10.

1. **Forward pressure plus backpressure (loops).** Route new work in automatically; agents, tests, CI and static analysis filter output before human review.
2. **Know your enemy.** Unattended models do not maintain code quality, so define the current state, the target architecture and the standards.
3. **Plan before you build, in proportion to rework cost** (likelihood of change times cost of change). Settle schemas and core interfaces early.
4. **Align visually.** HTML mockups, tables and charts beat walls of text (his "show me" skill).
5. **Let agents test their own work.** Give them screenshots, browsers, curl, and real build/run/test environments.
6. **Fight slop with deterministic tooling.** Lint rules, Factory's ESLint plugin, anti-slop rulesets, SlopCodeBench rules.
7. **Slop as a tool, not a sin.** Cheap, messy prototypes and experiments are fine behind feature flags.
8. **Feature flags and measurement / compound over time.** Eval everything, learn from past sessions, and turn failures into evals.
9. **Unify the forge.** Keep code, designs, decisions and plans linked so the "why" is recoverable.
10. **Own what can't be bought.** Infrastructure can be bought; codebase-specific verification must be built in-house.
11. **Maximize human leverage.** Optimize return on human time and attention, not code, PR or agent counts.
12. **Keep recalibrating the quality bar** as models change; there is no single right answer.

Caveats:
- Sources differ on where items 7 and 8 split; the ai.engineer summary orders it as cheap experiments, then feature flags, then compounding.
- Items 11 and 12 match manifesto resolutions 10 and 12 and the manifesto's closing line almost word for word. The press list may therefore blend the talk with the manifesto.
- Horthy defines the factory as people, tracker, build, tests, PRs, CI, staged rollout, users and monitoring. Only the "builder" box is replaced by agents.

### Companion: "No AI Slop: A Manifesto" [V]
- URL: https://www.slopmanifesto.com/
- Written by AIE CODE 2026 speakers; thanks to Philip Kiely and swyx. Horthy co-launched it on 2026-11-12. It had about 1,068 signatures when fetched.
- Draft gist: https://gist.github.com/dexhorthy/4cc96f01be5b1208519e75dad250a948
- **5 values:**
  - Outcomes over output
  - Understanding over speed
  - Your own thinking over a model's first draft
  - Better work over easier work
  - Improving the system over patching the output
- **12 resolutions:**
  1. Spend human attention wisely.
  2. Fight slop so AI makes work better, not just easier.
  3. Build tools for capturing intent and fast understanding.
  4. Think and research the problem first.
  5. Own the intent, taste and consequences of what you ship.
  6. Disclose agent authorship and check what matters.
  7. Kindly push back on slop.
  8. Keep reviewing something (plans, designs or results).
  9. Agent review, linters and verifiers are not enough; sample by stakes.
  10. Outcomes and user value over LOC, PRs, tokens or agent count.
  11. Unreviewed output is fine unless it undermines the outcome.
  12. Recurring mistakes mean you fix the system and automate the guardrails.
- Slop definition: less effort to produce than it costs to consume.

### Other "12-factor" candidates (less likely)
- **The Twelve-Factor Agentic SDLC** (tikalk; © 2026): https://github.com/tikalk/agentic-sdlc-12-factors / https://twelve-factor-agentic.org
  1. Strategic Mindset
  2. Context Scaffolding
  3. Mission Definition (issue becomes a versioned spec)
  4. Structured Planning
  5. Dual Execution Loops (sync and async)
  6. The Great Filter (human judgment)
  7. Adaptive Quality Gates
  8. AI-Augmented Risk-Based Testing
  9. Traceability
  10. Strategic Tooling (central gateway)
  11. Directives as Code
  12. Team Capability (versioned evals)
- **"12-Factor Agents: From AI Prototype to Software Factory"**, Arved Cornelsen, around October 2026: https://cornelsen.me/articles/12-factor-agents-software-factory/. Maps Horthy's 12-Factor Agents onto a factory pipeline; not a new list.
- **Google Cloud "From the twelve to sixteen-factor app"** (adds four AI-app factors): https://cloud.google.com/transform/from-the-twelve-to-sixteen-factor-app
- **Twelve-Factor App modernization** (the original 12factor.net is being rewritten as open source): https://github.com/twelve-factor/twelve-factor
- No document literally titled "12-Factor Factory" / "12 Factory App" was found.

---

## 4. Market 2026: agentic software factory approaches
1. **OpenAI "Harness engineering: leveraging Codex in an agent-first world"**, Ryan Lopopolo, **2026-02-11** [V]: https://openai.com/index/harness-engineering/
   - Three engineers, about 1M LOC, about 1,500 PRs, no hand-written code.
   - Engineers design the environment: AGENTS.md as a map, docs as the system of record, custom linters, agent-legible observability, and garbage-collection agents.
2. **StrongDM Software Factory**, around **2026-02** [S]: https://factory.strongdm.ai/ (Simon Willison write-up 2026-02-07: https://simonwillison.net/2026/Feb/7/software-factory/)
   - A "dark factory": no human writes or reviews code.
   - Specs plus holdout **scenarios** scored by LLM "satisfaction."
   - A **Digital Twin Universe** of cloned SaaS APIs (Okta, Slack, Jira) to resist reward hacking.
3. **Addy Osmani, "Software Factories, Light and Dark"**, **2026-07-20** [V]: https://addyosmani.com/blog/software-factories/
   - Layers: loop, harness, factory.
   - Verification, not generation, is the constraint; comprehension debt.
   - Choose dark or light per loop by how cheap verification is.
4. **Steve Yegge's Beads (around 2025-10) and Gas Town (around 2026-01)** [M/S]: https://github.com/steveyegge/beads, https://github.com/steveyegge/gastown
   - Beads: a git-backed issue graph used as agent memory.
   - Gas Town: a multi-agent orchestrator ("Mayor," worker "polecats") running 20–30 Claude Code instances as a coding-agent factory.
5. **Ralph Wiggum loop**, Geoffrey Huntley, around **2025-07** [M]: https://ghuntley.com/ralph/
   - A bash `while` loop that re-feeds the same prompt and spec to an agent with a fresh context each iteration, using files and git as memory.
   - Later packaged as a Claude Code plugin.
   - The basis of the "dumb zone" / fresh-context idea.
6. **Spec-driven development**
   - **GitHub Spec Kit** (2025-09) [M]: https://github.com/github/spec-kit. Flow: constitution, specify, plan, tasks, implement.
   - **AWS Kiro** (preview 2025-07) [M]: https://kiro.dev. EARS-format requirements, then design, then tasks, plus agent hooks.
   - **BMAD Method** [M]: https://github.com/bmad-code-org/BMAD-METHOD. Persona agents (Analyst, PM, Architect, Scrum Master, Dev, QA) passing sharded docs and stories.
7. **Factory.ai Droids** [M/S]: https://factory.ai
   - Enterprise "agent-native SDLC": Droids for code, review, incidents and migrations, triggered from Slack, Linear and CI.
   - 2026: acquired Lumetric (May), Typedef, and HumanLayer (2026-11-04). Now the home of Horthy's factory and anti-slop work.
8. **GitHub Copilot coding agent and Agent HQ** [M]: https://github.blog
   - Copilot coding agent (GA around 2025-09) takes issue-assigned async PRs in Actions sandboxes.
   - **Agent HQ** (Universe, 2025-10-28) is a "mission control" to run Copilot, Claude, Codex and other agents on GitHub, with custom agents and AGENTS.md support.
9. **OpenAI Codex (cloud, CLI and IDE)** [M]: https://openai.com/codex
   - Parallel cloud sandboxes per task (2025-05), Codex code review, and AGENTS.md as the instruction file.
   - The vehicle for harness engineering.
10. **Claude Code: subagents, hooks, skills, plugins, headless and Agent SDK** [M]: https://docs.claude.com/en/docs/claude-code
    - The de facto substrate for RPI/QRSPI, Ralph and Gas Town.
    - Skills (2025-10) are the packaged-process form that Tan's pstack also uses.
11. **Cursor background/cloud agents, Bugbot and plugins** [M/S]: https://cursor.com
    - Async cloud agents and Bugbot PR review.
    - The plugin spec (cursor/plugins) hosts pstack.
12. **Devin (Cognition) and Amp (Sourcegraph)** [M]
    - Devin (https://devin.ai): autonomous cloud SWE; Cognition acquired Windsurf in 2025-07.
    - Amp (https://ampcode.com): opinionated agent with subagents, "oracle" and thread sharing.
13. **AGENTS.md standard** (2025-08; donated to the Linux Foundation's Agentic AI Foundation in 2025-12) [M]: https://agents.md
    - A vendor-neutral repo instruction file. Both Tan and OpenAI treat it as the weakest, unenforceable layer: use it as a map and enforce through lint.
14. **Eval-driven development / SlopCodeBench** [S]
    - Turn failures into evals and track code-quality regressions across models.
    - Horthy's SlopCodeBench posts sit in the ACE repo.

### Cross-cutting consensus in 2026
- Verification and backpressure, not generation, are the bottleneck.
- Encode corrections deterministically: architecture, then types and lint, then tests, then prose, then humans.
- Fresh or compacted context, with small focused loops.
- Humans review upstream artifacts (questions, specs, plans) and sample outputs by stakes.
- "Dark" factories are confined to domains that are cheap to verify.
- The backlash term of the moment is "slop."
