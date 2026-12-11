// Literal-string translations for /deepseek-harness/ and /zh/deepseek-harness/.
// Both locales satisfy DshPageTranslations in full (no optional fallback).

import type { Locale } from './index';

export interface DshPageTranslations {
  metaTitle: string;
  metaDescription: string;
  breadcrumbAriaLabel: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  badge: string;
  title: string;
  lead: string;
  ctaInstall: string;
  ctaModels: string;
  ctaGithub: string;
  ctaNpm: string;
  newTabSuffix: string;
  tocAriaLabel: string;
  toc: { label: string; href: string }[];
  heroTerminal: {
    title: string;
    subtitle: string;
    lines: { tag: string; text: string; tone: 'fast' | 'meta' | 'smart' | 'warn' | 'worker' }[];
    caption: string;
  };
  install: {
    label: string;
    title: string;
    subtitle: string;
    specs: { key: string; value: string }[];
    methods: {
      id: string;
      badge: string;
      title: string;
      summary: string;
      terminalTitle: string;
      commands: string[];
      note: string;
    }[];
    calloutTitle: string;
    calloutBody: string;
  };
  config: {
    label: string;
    title: string;
    subtitle: string;
    layersTitle: string;
    layers: { num: string; name: string; detail: string }[];
    guiEyebrow: string;
    guiTitle: string;
    guiBody: string;
    guiFields: { field: string; control: string; example: string }[];
    guiReloadNote: string;
    cliTitle: string;
    cliCommands: { cmd: string; comment: string }[];
    patchWarningTitle: string;
    patchWarningBefore: string;
    patchWarningPath: string;
    patchWarningAfter: string;
  };
  workers: {
    label: string;
    title: string;
    subtitle: string;
    states: { label: string; badge: string; detail: string; active: boolean }[];
    introBefore: string;
    introCode: string;
    introAfter: string;
    cmdTitle: string;
    cmdEntries: { cmd: string; desc: string }[];
    cmdFootnote: string;
    points: { title: string; desc: string }[];
  };
  judge: {
    label: string;
    title: string;
    subtitle: string;
    metrics: { value: string; label: string }[];
    modes: { id: string; name: string; badge: string; desc: string; config: string }[];
    timeoutTitle: string;
    timeoutParagraphs: string[];
    guards: { key: string; value: string; desc: string }[];
    ladderTitle: string;
    ladder: { step: string; name: string; desc: string }[];
  };
  failover: {
    label: string;
    title: string;
    subtitle: string;
    counterSummary: { key: string; value: string }[];
    backoffTitle: string;
    backoffDesc: string;
    backoffRows: { category: string; start: string; progression: string }[];
    backoffFootnote: string;
    cacheTitle: string;
    cacheDesc: string;
    cacheBullets: string[];
  };
  commands: {
    label: string;
    title: string;
    subtitle: string;
    colCommand: string;
    colScope: string;
    colEffect: string;
    rows: { cmd: string; scope: string; effect: string }[];
  };
  diff: {
    label: string;
    title: string;
    subtitle: string;
    colArea: string;
    colPi: string;
    colDsh: string;
    rows: { area: string; pi: string; dsh: string }[];
  };
  faq: {
    label: string;
    title: string;
    subtitle: string;
    countLabel: string;
    counterNote: string;
    items: { q: string; a: string }[];
  };
  nextStep: {
    eyebrow: string;
    title: string;
    desc: string;
    modelsCta: string;
    homeCta: string;
    githubCta: string;
  };
}

const en: DshPageTranslations = {
  metaTitle: 'DeepSeek Harness Model Router (dsh-shift-router) — Shift Router',
  metaDescription:
    'Install dsh-shift-router for DeepSeek Harness: GUI settings card, /router allow-workers pinning, 15s decision-model timeout, and 429/402/5xx failover.',
  breadcrumbAriaLabel: 'Breadcrumb',
  breadcrumbHome: 'Shift Router',
  breadcrumbCurrent: 'DeepSeek Harness',
  badge: 'dsh-shift-router · DeepSeek Harness plugin',
  title: 'Two-tier model routing for DeepSeek Harness.',
  lead: 'Send routine turns to a fast, cheap chain and consequential turns to a frontier Smart chain using expected cost. Configure live from the Shift-Router GUI card or /router config, pin delegated subagents to Fast with /router allow-workers, and recover mid-turn from 429, 402, or 5xx errors without crossing tiers.',
  ctaInstall: 'Install plugin',
  ctaModels: 'Model pairings',
  ctaGithub: 'GitHub',
  ctaNpm: 'npm',
  newTabSuffix: 'opens in a new tab',
  tocAriaLabel: 'On this page',
  toc: [
    { label: 'Install', href: '#install' },
    { label: 'GUI & Config', href: '#gui-config' },
    { label: 'allow-workers', href: '#allow-workers' },
    { label: 'Decision timeout', href: '#decision-timeout' },
    { label: 'Failover', href: '#failover' },
    { label: 'Commands', href: '#commands' },
    { label: 'FAQ', href: '#faq' },
  ],
  heroTerminal: {
    title: 'dsh — transcript notices',
    subtitle: 'no status bar needed · live in transcript',
    lines: [
      { tag: 'FAST', text: '[shift-router] Fast (deepseek-v4-flash) · pSmart 0.14 < θ 0.33', tone: 'fast' },
      { tag: 'UP', text: '[shift-router] Fast → Smart (deepseek-v4-pro) · pSmart 0.81 ≥ θ 0.33', tone: 'smart' },
      { tag: 'WORK', text: 'delegate → worker pinned to deepseek-v4-flash (allow-workers on)', tone: 'worker' },
      { tag: '429', text: '[shift-router] deepseek-v4-pro 429 → cooldown 16m, retrying kimi-k3', tone: 'warn' },
      { tag: 'OK', text: '[shift-router] Smart tier continues on kimi-k3 · never crossed tier', tone: 'meta' },
    ],
    caption: 'DeepSeek Harness does not reserve a status-bar slot for plugins, so switches appear inline in the transcript.',
  },
  install: {
    label: '01 · Install',
    title: 'Add it from npm, Git, or a local build.',
    subtitle: 'Enter the package name in the DeepSeek Harness plugin page, or run one CLI command. The router starts as a safe no-op until you assign Fast and Smart models.',
    specs: [
      { key: 'Runtime', value: 'Node.js ≥ 22' },
      { key: 'Dependencies', value: '0 bundled runtime deps' },
      { key: 'Host peers', value: 'cordis · dsh-llm · schemastery' },
      { key: 'License', value: 'MIT · open source' },
    ],
    methods: [
      {
        id: 'npm',
        badge: 'Recommended',
        title: 'From npm (prebuilt)',
        summary: 'Pulls the compiled package artifact directly — no build script executes on your machine and nothing extra needs authorization.',
        terminalTitle: 'shell — npm release',
        commands: ['dsh plugin --profile web add dsh-shift-router'],
        note: 'You can also paste dsh-shift-router directly into the in-app Plugins page.',
      },
      {
        id: 'git',
        badge: 'Pinned tag',
        title: 'From Git source',
        summary: 'Fetches repository source and runs the prepare script to compile dist/. Always pin a tag or commit hash so future pushes do not shift your running code silently.',
        terminalTitle: 'shell — git tag',
        commands: ['dsh plugin --profile web add github:green-dalii/dsh-shift-router#v0.7.5'],
        note: 'On pnpm ≥ 10, the first git install refuses prepare until you allow the dependency key pnpm prints.',
      },
      {
        id: 'local',
        badge: 'Development',
        title: 'From a local checkout or tarball',
        summary: 'Build the plugin once, then register its folder path (or an archive generated via npm pack) in your target profile.',
        terminalTitle: 'shell — local checkout',
        commands: [
          'git clone https://github.com/green-dalii/dsh-shift-router.git',
          'cd dsh-shift-router && npm install && npm run build',
          'dsh plugin --profile web add /path/to/dsh-shift-router',
        ],
        note: 'Useful when hacking on routing logic locally; rebuilding dist/index.js requires a harness restart.',
      },
    ],
    calloutTitle: 'Version & DeepSeek Harness 0.2.2 note',
    calloutBody: 'The pinned tag above tracks this documentation snapshot (dsh v0.7.5). If you run DeepSeek Harness 0.2.2 or newer, install the unpinned npm package or check GitHub Releases for v0.9.0+, which adapts to the 0.2.2 model-selection carrier. Both release lines leave credentials untouched and ship with safe empty-tier defaults.',
  },
  config: {
    label: '02 · GUI & Configuration',
    title: 'One live namespace, edited by card or command.',
    subtitle: 'The Shift-Router GUI settings card and /router config both read and write the shift-router settings namespace. Every config edit persists and takes effect immediately.',
    layersTitle: 'Precedence (later wins)',
    layers: [
      { num: '01', name: 'Composition defaults', detail: 'Safe built-in defaults (θ ≈ 0.33, judgeTimeout 5000 ms, empty tiers)' },
      { num: '02', name: 'cordis.patch.yml row', detail: 'Profile-level declaration managed under ~/.dsh/profiles/<name>/' },
      { num: '03', name: 'Live user store', detail: 'Edits saved through the GUI card or /router config commands' },
    ],
    guiEyebrow: 'Settings namespace · shift-router',
    guiTitle: 'Shift-Router GUI card',
    guiBody: 'Edit every scalar leaf field — toggles, numbers, and enums — alongside ordered Fast and Smart model chains without leaving the web UI.',
    guiFields: [
      { field: 'tiers.fast.models', control: 'Ordered chain', example: 'deepseek-v4-flash → kimi-k3' },
      { field: 'tiers.smart.models', control: 'Ordered chain', example: 'deepseek-v4-pro → kimi-k3' },
      { field: 'routing.economics.mode', control: 'Enum preset', example: 'eco | default | sport' },
      { field: 'routing.judge.mode', control: 'Enum select', example: 'fast-chain | custom | decision' },
      { field: 'routing.judgeTimeout', control: 'Number (ms)', example: '5000 (15000 floor in decision)' },
      { field: 'orchestration.mode', control: 'Enum select', example: 'auto | off' },
    ],
    guiReloadNote: 'Live config updates do not depend on HMR and need no restart. Only compiled plugin module changes (dist/index.js) require restarting DeepSeek Harness.',
    cliTitle: 'dsh — /router config',
    cliCommands: [
      { cmd: '/router config', comment: 'open numbered editor + available providers' },
      { cmd: '/router config set-fast deepseek/deepseek-v4-flash', comment: 'replace Fast chain with one model' },
      { cmd: '/router config set-smart deepseek/deepseek-v4-pro', comment: 'replace Smart chain with one model' },
      { cmd: '/router config get routing.judgeTimeout', comment: 'inspect one field by number or path' },
      { cmd: '/router config set routing.judgeTimeout 15000', comment: 'persist an override (JSON auto-parsed)' },
      { cmd: '/router config diff', comment: 'list all active user-layer overrides' },
      { cmd: '/router config unset routing.judgeTimeout', comment: 'revert a field to its default' },
    ],
    patchWarningTitle: 'Watch out when overriding cordis.patch.yml',
    patchWarningBefore: 'In ',
    patchWarningPath: '~/.dsh/profiles/<name>/cordis.patch.yml',
    patchWarningAfter: ', later layers win and a patch row replaces the target row’s entire config value rather than deep-merging it. Any row that overrides shift-router must restate every key it needs.',
  },
  workers: {
    label: '03 · Subagent Pinning',
    title: 'Keep delegated workers cheap with /router allow-workers.',
    subtitle: 'In DeepSeek Harness, only top-level agents pass through the per-turn judge. Subagents keep their own model unless you authorize the plugin’s Fast chain.',
    states: [
      {
        label: 'Allowlist enabled',
        badge: 'recommended',
        detail: 'delegate picks a healthy Fast-tier route for each worker’s agentOptions.',
        active: true,
      },
      {
        label: 'Allowlist disabled (default)',
        badge: 'inherits smart',
        detail: 'Workers inherit the CTO’s Smart model, disclosed in /router status under Worker delegation.',
        active: false,
      },
    ],
    introBefore: 'Worker model pinning sits behind the harness’s own ',
    introCode: 'subagent-model-selection-settings',
    introAfter: ' allowlist, which starts turned off. Instead of editing that file by hand, run a single command after saving your Fast tier.',
    cmdTitle: 'dsh — authorize Fast workers',
    cmdEntries: [
      { cmd: '/router allow-workers on', desc: 'Write your Fast-tier routes into subagent-model-selection-settings so delegate can pin workers to Fast.' },
      { cmd: '/router allow-workers off', desc: 'Revoke worker authorization while leaving your configured Fast chain intact.' },
      { cmd: '/router orchestrate off', desc: 'Disable CTO delegation altogether and stay on plain two-tier per-turn routing.' },
    ],
    cmdFootnote: 'Every run reports the exact routes written — or the concrete reason authorization could not be applied (for example, if the allowlist plugin is not mounted in the active profile).',
    points: [
      {
        title: 'Blocking delegate tool',
        desc: 'Complex Smart turns use the plugin’s delegate tool, which calls the harness subagent service and awaits completion so the CTO reviews real output. DSH’s native subagent tool only returns a launch receipt and is denied while orchestrating.',
      },
      {
        title: 'Code-enforced hard caps',
        desc: 'Delegation rounds and consecutive worker failures are tracked and enforced inside the plugin, not left to prompt instructions. Once a cap hits, delegate is denied outright and the system prompt tells the CTO to wrap up.',
      },
      {
        title: 'Fresh context keeps workers small',
        desc: 'Each delegated worker handles one scoped task without carrying the full conversation history. Simple Fast turns never trigger orchestration at all.',
      },
      {
        title: 'Visible verification in /router status',
        desc: 'Check the Worker delegation: line in /router status to confirm whether delegated workers are pinned to Fast or inheriting the CTO’s model, alongside active round and escalation counters.',
      },
    ],
  },
  judge: {
    label: '04 · Judge Modes & Timeout',
    title: 'Why decision mode needs a 15-second timeout floor.',
    subtitle: 'By default the judge reuses your Fast LLM chain with a 5,000 ms timeout. Switching to a decision model removes JSON parsing — but changes latency dramatically.',
    metrics: [
      { value: '5,000 ms', label: 'default LLM judge timeout' },
      { value: '15,000 ms', label: 'floor enforced in decision mode' },
      { value: '1.4–5.7 s', label: 'measured DSH decision latency' },
    ],
    modes: [
      {
        id: 'fast-chain',
        name: 'Fast chain',
        badge: 'default',
        desc: 'Reuses the same Fast-tier chain that handles routine coding turns. Zero extra credentials and usually completes in 200 ms–2 s.',
        config: 'routing.judge.mode = "fast-chain"',
      },
      {
        id: 'custom',
        name: 'Dedicated judge chain',
        badge: 'optional',
        desc: 'Points classification at a separate ordered model chain when you want one specific model judging independently from execution models.',
        config: 'routing.judge.mode = "custom"',
      },
      {
        id: 'decision',
        name: 'Decision model',
        badge: 'Beta',
        desc: 'TypeSafe Jev / System One class endpoints that return a typed option plus probability instead of prose — eliminating malformed-reply parse failures (~$0.0001 per turn).',
        config: 'routing.judge.mode = "decision"',
      },
    ],
    timeoutTitle: 'What live endpoint measurements showed on DSH',
    timeoutParagraphs: [
      'Against the live decision-model endpoint on DeepSeek Harness, verdicts arrived accurately in 1.4–5.7 s (and up to 6.6 s across wider runs). With the default 5,000 ms timeout, two calls in the live check would have been aborted before replying — which is why decision mode raises the minimum routing.judgeTimeout to 15,000 ms.',
      'One practical caveat: in that 4-prompt live DSH check, tier choices returned fully decided on every prompt rather than smoothly spread probabilities, while only the orchestration signal behaved as a graded score (0.10–0.83). Treat decision models as a hard classifier suited to background or batch runs; for interactive turns where latency matters most, keep fast-chain or custom.',
    ],
    guards: [
      { key: 'routing.judgeTimeout', value: '5000 ms (15000 floor)', desc: 'Upper wait per judge call before stepping down the availability ladder.' },
      { key: 'routing.judgeMaxTokens', value: '4000', desc: 'Maximum output tokens requested from a single judge call.' },
      { key: 'routing.judgePromptCap', value: '6000 chars', desc: 'Maximum prompt characters forwarded to the judge to bound cost.' },
    ],
    ladderTitle: 'Judge availability ladder — never stall, never guess',
    ladder: [
      { step: '01', name: 'Configured judge source', desc: 'Runs your selected decision or custom chain first (covers both bad config and call-time 429/5xx/timeout).' },
      { step: '02', name: 'Fast-chain LLM judge', desc: 'If the configured source fails mid-turn, the router drops cleanly to your Fast-tier LLM judge in the same turn.' },
      { step: '03', name: 'No routing (pass-through)', desc: 'With no usable judge left, your session model handles the turn, orchestration is cleared, and a notice prints once per session.' },
    ],
  },
  failover: {
    label: '05 · Failover & Cache',
    title: 'Mid-turn failover inside the same tier.',
    subtitle: 'Put two or three models in each chain. When a provider hits a rate limit, drains its balance, or returns 5xx, the next healthy entry takes over in the same turn.',
    counterSummary: [
      { key: '5xx first cooldown', value: '1m → 6h cap' },
      { key: '4xx / quota cooldown', value: '16m → 6h cap' },
      { key: 'Cross-tier fallback', value: 'Never' },
    ],
    backoffTitle: 'Exponential-backoff cooldown schedule',
    backoffDesc: 'Triggered on 429 rate limits, 402 Insufficient Balance, 5xx outages, quota or Codex usage-limit exhaustion, and unsupported-model responses. Any healthy 2xx clears cooldown.',
    backoffRows: [
      { category: 'Server errors (5xx)', start: '1m', progression: '1m → 4m → 16m → 1h04m → 4h16m → 6h cap' },
      { category: 'Client limits (429 / 402 / quota / usage-limit)', start: '16m', progression: '16m → 1h04m → 4h16m → 6h cap' },
      { category: 'Auth & config errors (400 / 401)', start: 'No cooldown', progression: 'Surfaced immediately instead of masking broken keys' },
    ],
    backoffFootnote: 'Failover stays strictly inside the chosen tier — a Smart turn never silently drops to Fast, and a Fast turn never jumps to flagship pricing on its own.',
    cacheTitle: 'Cache-aware switching',
    cacheDesc: 'When Fast and Smart share the same provider, hopping back down too early throws away a warm prompt cache and can cost more than staying put.',
    cacheBullets: [
      'Divides the effective Smart threshold θ by sameFamilyPenalty (default 1.5) for shared-provider pairs.',
      'Holds off mid-session downgrades while the prompt cache stays warm.',
      'Pairs with downgradeMemory (default 2 consecutive decisive fast turns) and minConfidence (0.5 hold) to stop ping-ponging.',
    ],
  },
  commands: {
    label: '06 · Command Reference',
    title: 'Every slash command inside DeepSeek Harness.',
    subtitle: 'Gear presets and /router config writes persist in the shift-router store; /router on and off stay scoped to the active session.',
    colCommand: 'Command',
    colScope: 'Persistence',
    colEffect: 'What it does',
    rows: [
      { cmd: '/router', scope: 'Read-only', effect: 'Compact one-line status snapshot.' },
      { cmd: '/router status  (/router stats)', scope: 'Read-only', effect: 'Full report: gear (R → θ), tiers, decision window (holds shown as h), actual vs. intended model, Worker delegation:, transitions, cooldowns, tokens, and optional USD cost telemetry.' },
      { cmd: '/router on  |  /router off', scope: 'Session', effect: 'Enable or pause routing for the current session without uninstalling.' },
      { cmd: '/router eco  |  default  |  sport', scope: 'Persisted', effect: 'Set routing.economics.mode: eco (R=2, θ=0.5), default (R=3, θ≈0.33), or sport (R=5, θ=0.2).' },
      { cmd: '/router allow-workers [on|off]', scope: 'Persisted', effect: 'Authorize or revoke Fast-tier routes inside subagent-model-selection-settings.' },
      { cmd: '/router orchestrate auto|off', scope: 'Persisted', effect: 'Toggle Smart-CTO delegation to Fast subagents on complex turns.' },
      { cmd: '/router config', scope: 'Interactive', effect: 'List numbered fields with live values, available providers, and inline syntax.' },
      { cmd: '/router config get <N|path>', scope: 'Read-only', effect: 'Print one field’s current value, e.g. get routing.judgeTimeout.' },
      { cmd: '/router config set <N|path> <val>', scope: 'Persisted', effect: 'Save an override immediately (JSON arrays and objects are parsed automatically).' },
      { cmd: '/router config set-fast <p/m>', scope: 'Persisted', effect: 'Replace the Fast-tier chain with a single provider/model entry.' },
      { cmd: '/router config set-smart <p/m>', scope: 'Persisted', effect: 'Replace the Smart-tier chain with a single provider/model entry.' },
      { cmd: '/router config unset <N|path>', scope: 'Persisted', effect: 'Remove a user override so the field reverts to its default layer.' },
      { cmd: '/router config diff', scope: 'Read-only', effect: 'Show every override currently held in the user layer.' },
      { cmd: '/router verbose  (/router log)', scope: 'Session', effect: 'Emit a [shift-router] transcript notice on every judged turn instead of switches only.' },
    ],
  },
  diff: {
    label: '07 · Edition Differences',
    title: 'How dsh-shift-router differs from pi-shift-router.',
    subtitle: 'Same expected-cost math, gear presets, and failover ladder — adapted cleanly to DeepSeek Harness’s plugin architecture.',
    colArea: 'Area',
    colPi: 'pi-shift-router',
    colDsh: 'dsh-shift-router',
    rows: [
      { area: 'Host & Node.js', pi: 'pi-coding-agent · Node.js ≥ 24', dsh: 'DeepSeek Harness · Node.js ≥ 22' },
      { area: 'Install command', pi: 'pi install npm:pi-shift-router', dsh: 'dsh plugin --profile web add dsh-shift-router' },
      { area: 'Config store', pi: 'User + project JSON files (/router config wizard)', dsh: 'shift-router namespace (GUI card + /router config + cordis.patch.yml)' },
      { area: 'Status visibility', pi: 'TUI status bar + inline toast notifications', dsh: 'Inline [shift-router] notices written to the transcript' },
      { area: 'Subagent delegation', pi: 'Optional pi-subagents extension', dsh: 'Built-in blocking delegate tool; native subagent tool denied during orchestration' },
      { area: 'Worker Fast pinning', pi: 'Pinned directly from Fast tier', dsh: 'Authorized via /router allow-workers into subagent-model-selection-settings' },
      { area: 'Host peerDependencies', pi: '@earendil-works/pi-tui', dsh: '@deepseek-ai/cordis, @deepseek-ai/dsh-llm, @deepseek-ai/schemastery' },
    ],
  },
  faq: {
    label: 'FAQ',
    title: 'DeepSeek Harness questions, answered.',
    subtitle: 'The details specific to running Shift Router as a DSH plugin.',
    countLabel: 'questions',
    counterNote: 'Matches the live plugin behavior on DeepSeek Harness.',
    items: [
      {
        q: 'Does dsh-shift-router route DeepSeek Harness subagents automatically?',
        a: 'No. Only top-level agents pass through the per-turn judge; subagents keep their own model by default. When orchestration delegates work on a complex turn, run /router allow-workers on to pin delegated workers to your Fast chain.',
      },
      {
        q: 'Why do I need /router allow-workers on?',
        a: 'DeepSeek Harness restricts worker model overrides behind its own subagent-model-selection-settings allowlist, which starts off. /router allow-workers on writes your Fast-tier routes into that allowlist so the blocking delegate tool can pick a healthy Fast model. Without it, workers inherit the CTO’s Smart model and /router status notes that in the Worker delegation: line.',
      },
      {
        q: 'Why does decision mode enforce a 15-second judgeTimeout instead of 5 seconds?',
        a: 'Live tests against decision-model endpoints on DeepSeek Harness measured 1.4–5.7 seconds per verdict (and up to 6.6 seconds in broader runs). The default 5,000 ms timeout works well for fast LLM judges but aborts slower decision calls mid-flight, so decision mode raises the floor to 15,000 ms.',
      },
      {
        q: 'Do GUI card edits or /router config set require a restart or HMR?',
        a: 'No. Both edit the same live shift-router namespace and take effect immediately without relying on HMR. You only need to restart DeepSeek Harness after updating compiled plugin code such as dist/index.js.',
      },
      {
        q: 'Which errors trigger failover — and can a Smart turn downgrade to Fast mid-turn?',
        a: 'Failover triggers on 429 rate limits, 402 Insufficient Balance, 5xx server errors, quota or Codex usage-limit exhaustion, and unsupported-model failures (5xx cools down from 1 minute; failover-worthy 4xx starts at 16 minutes; both cap at 6 hours). 400 and 401 errors never trigger failover, and retries always stay within the same tier — a Smart turn never silently drops to Fast.',
      },
    ],
  },
  nextStep: {
    eyebrow: 'Next step',
    title: 'Pick your Fast and Smart model chains.',
    desc: 'Browse subscription plans, local quantized picks by VRAM, same-provider tier ladders, and cross-provider failover pairs that work identically on DeepSeek Harness.',
    modelsCta: 'View model pairings',
    homeCta: 'Back to overview',
    githubCta: 'Open dsh-shift-router on GitHub',
  },
};

const zh: DshPageTranslations = {
  metaTitle: 'DeepSeek Harness 双层模型路由插件（dsh-shift-router）— Shift Router',
  metaDescription:
    'DeepSeek Harness 模型路由插件 dsh-shift-router 指南：npm 安装、GUI 卡片、/router allow-workers、决策模型 15 秒超时与 429/5xx 故障转移。',
  breadcrumbAriaLabel: '面包屑导航',
  breadcrumbHome: 'Shift Router',
  breadcrumbCurrent: 'DeepSeek Harness',
  badge: 'dsh-shift-router · DeepSeek Harness 插件',
  title: '专为 DeepSeek Harness 打造的双层模型路由。',
  lead: '按期望成本把日常轮次交给便宜的 Fast 模型链，把关键架构与评审交给旗舰 Smart 模型链。通过 GUI「Shift-Router」卡片或 /router config 实时生效，用 /router allow-workers 把编排子代理钉到 Fast 链，遇 429、402 余额不足或 5xx 报错时同轮同层切换。',
  ctaInstall: '立即安装',
  ctaModels: '推荐模型配对',
  ctaGithub: 'GitHub',
  ctaNpm: 'npm',
  newTabSuffix: '将在新标签页打开',
  tocAriaLabel: '本页目录',
  toc: [
    { label: '安装', href: '#install' },
    { label: 'GUI 与配置', href: '#gui-config' },
    { label: 'allow-workers', href: '#allow-workers' },
    { label: '决策模型超时', href: '#decision-timeout' },
    { label: '故障转移', href: '#failover' },
    { label: '命令速查', href: '#commands' },
    { label: '常见问题', href: '#faq' },
  ],
  heroTerminal: {
    title: 'dsh — 对话流路由通知',
    subtitle: '无需状态栏槽位 · 切换时直接写入对话流',
    lines: [
      { tag: 'FAST', text: '[shift-router] Fast (deepseek-v4-flash) · pSmart 0.14 < θ 0.33', tone: 'fast' },
      { tag: 'UP', text: '[shift-router] Fast → Smart (deepseek-v4-pro) · pSmart 0.81 ≥ θ 0.33', tone: 'smart' },
      { tag: 'WORK', text: 'delegate → worker 已固定到 deepseek-v4-flash（allow-workers 已开启）', tone: 'worker' },
      { tag: '429', text: '[shift-router] deepseek-v4-pro 429 → 冷却 16m，切换至 kimi-k3 重试', tone: 'warn' },
      { tag: 'OK', text: '[shift-router] Smart 层由 kimi-k3 接管 · 严守同层不跨档', tone: 'meta' },
    ],
    caption: 'DeepSeek Harness 未向插件开放底部状态栏槽位，因此每次切档或换模型都会以行内通知写入对话流。',
  },
  install: {
    label: '01 · 安装',
    title: '支持 npm、Git 仓库或本地目录安装。',
    subtitle: '可以直接在应用内插件页填入包名，也可以跑一条命令行。未配置 Fast 和 Smart 列表前，插件保持安全的空操作，不会改动你原有的模型。',
    specs: [
      { key: '运行环境', value: 'Node.js ≥ 22' },
      { key: '运行时依赖', value: '0 个自有依赖' },
      { key: '宿主 Peer', value: 'cordis · dsh-llm · schemastery' },
      { key: '开源协议', value: 'MIT 许可' },
    ],
    methods: [
      {
        id: 'npm',
        badge: '推荐',
        title: '从 npm 安装（预构建产物）',
        summary: '直接拉取编译好的发布包 —— 本机不运行构建脚本，也无需额外授权任何生命周期钩子。',
        terminalTitle: 'shell — npm 发布版',
        commands: ['dsh plugin --profile web add dsh-shift-router'],
        note: '也可以直接在 DeepSeek Harness 应用的插件页输入 dsh-shift-router。',
      },
      {
        id: 'git',
        badge: '锁定 Tag',
        title: '从 Git 源码安装',
        summary: '拉取源码并通过 prepare 脚本构建 dist/。建议始终锁定具体 tag 或 commit hash，避免后续 push 悄悄改变线上运行版本。',
        terminalTitle: 'shell — git tag',
        commands: ['dsh plugin --profile web add github:green-dalii/dsh-shift-router#v0.7.5'],
        note: '使用 pnpm ≥ 10 时，首次安装 Git 依赖会拦截 prepare 脚本，按 pnpm 提示放行对应依赖 key 即可。',
      },
      {
        id: 'local',
        badge: '本地开发',
        title: '从本地检出或 tarball 安装',
        summary: '本地先编译一次，再把目录路径（或 npm pack 生成的 .tgz 包）添加到目标 profile。',
        terminalTitle: 'shell — 本地目录',
        commands: [
          'git clone https://github.com/green-dalii/dsh-shift-router.git',
          'cd dsh-shift-router && npm install && npm run build',
          'dsh plugin --profile web add /path/to/dsh-shift-router',
        ],
        note: '适合二次开发或调试路由策略；修改编译产物 dist/index.js 后需要重启 DeepSeek Harness。',
      },
    ],
    calloutTitle: '版本号与 DeepSeek Harness 0.2.2 说明',
    calloutBody: '上面的 Git 示例 tag 对应本站当前文档快照（dsh v0.7.5）。如果你正在运行 DeepSeek Harness 0.2.2 及以上版本，建议直接执行不锁版本的 npm 安装命令，或在 GitHub Releases 选用已适配 0.2.2 模型选择载体的 v0.9.0+。两类安装均不触碰已有凭据。',
  },
  config: {
    label: '02 · GUI 与配置',
    title: '同一份命名空间，卡片与命令实时互通。',
    subtitle: 'Web 端的「Shift-Router」设置卡片和 /router config 读写同一个 shift-router 设置命名空间，所有配置改动立即持久化并生效。',
    layersTitle: '配置优先级（后层覆盖前层）',
    layers: [
      { num: '01', name: '内置组合默认值', detail: '安全默认项（θ ≈ 0.33、judgeTimeout 5000 ms、空模型链）' },
      { num: '02', name: 'cordis.patch.yml 声明行', detail: '位于 ~/.dsh/profiles/<name>/ 下的 profile 级补丁' },
      { num: '03', name: '用户层实时配置', detail: '通过 GUI 卡片或 /router config 命令保存的覆盖项' },
    ],
    guiEyebrow: '设置命名空间 · shift-router',
    guiTitle: 'Shift-Router GUI 配置卡片',
    guiBody: '无需手写 JSON，直接在设置表单中编辑全部标量字段（开关、数字、枚举）以及按优先级排序的 Fast 与 Smart 模型链。',
    guiFields: [
      { field: 'tiers.fast.models', control: '有序模型链', example: 'deepseek-v4-flash → kimi-k3' },
      { field: 'tiers.smart.models', control: '有序模型链', example: 'deepseek-v4-pro → kimi-k3' },
      { field: 'routing.economics.mode', control: '枚举预设', example: 'eco | default | sport' },
      { field: 'routing.judge.mode', control: '枚举选择', example: 'fast-chain | custom | decision' },
      { field: 'routing.judgeTimeout', control: '数值（ms）', example: '5000（decision 模式下限 15000）' },
      { field: 'orchestration.mode', control: '枚举选择', example: 'auto | off' },
    ],
    guiReloadNote: '配置热更新不依赖 HMR，改完即生效，无需重启。只有外部插件的编译代码改动（如 dist/index.js）才需要重启 DeepSeek Harness。',
    cliTitle: 'dsh — /router config',
    cliCommands: [
      { cmd: '/router config', comment: '打开带编号的交互列表与可用 provider' },
      { cmd: '/router config set-fast deepseek/deepseek-v4-flash', comment: '将 Fast 链替换为单个模型' },
      { cmd: '/router config set-smart deepseek/deepseek-v4-pro', comment: '将 Smart 链替换为单个模型' },
      { cmd: '/router config get routing.judgeTimeout', comment: '按编号或路径查看单个字段当前值' },
      { cmd: '/router config set routing.judgeTimeout 15000', comment: '保存覆盖项（JSON 值会自动解析）' },
      { cmd: '/router config diff', comment: '查看用户层当前持有的全部覆盖项' },
      { cmd: '/router config unset routing.judgeTimeout', comment: '清除覆盖项，恢复默认层数值' },
    ],
    patchWarningTitle: '修改 cordis.patch.yml 时的整行覆盖规则',
    patchWarningBefore: '在 ',
    patchWarningPath: '~/.dsh/profiles/<name>/cordis.patch.yml',
    patchWarningAfter: ' 中，后层优先生效，且补丁行会完整替换目标行的整个配置对象，而不是深度合并。若你在 patch 中覆盖 shift-router，请完整列出该行所需的全部字段。',
  },
  workers: {
    label: '03 · 子代理白名单',
    title: '用 /router allow-workers 把委派子代理钉到 Fast 层。',
    subtitle: '在 DeepSeek Harness 里，只有顶层 Agent 会经过每轮裁判；子代理本身不会被自动路由，除非授权插件使用 Fast 模型链。',
    states: [
      {
        label: '白名单已开启',
        badge: '推荐',
        detail: 'delegate 会从 Fast 链挑一条健康路由写入 worker 的 agentOptions。',
        active: true,
      },
      {
        label: '白名单关闭（默认）',
        badge: '继承 Smart',
        detail: 'worker 继承 CTO 的 Smart 模型，路由器会在 /router status 的 Worker delegation: 行里如实说明。',
        active: false,
      },
    ],
    introBefore: 'DSH 将子代理指定模型的权限收口在宿主自带的 ',
    introCode: 'subagent-model-selection-settings',
    introAfter: ' 白名单之后，默认处于关闭状态。配好 Fast 链后，跑一条命令即可自动写入，不必手改配置。',
    cmdTitle: 'dsh — 授权 Fast 子代理路由',
    cmdEntries: [
      { cmd: '/router allow-workers on', desc: '把当前 Fast 链路由写入 subagent-model-selection-settings，让 delegate 能把 worker 钉在便宜档位。' },
      { cmd: '/router allow-workers off', desc: '撤回白名单授权，同时保留你已配置好的 Fast 链路由。' },
      { cmd: '/router orchestrate off', desc: '关闭 CTO 任务级编排，仅保留普通的双层按轮路由。' },
    ],
    cmdFootnote: '每次执行都会明确回报实际写入了哪些路由；若当前 profile 未挂载该白名单插件，也会直接给出拒绝原因。',
    points: [
      {
        title: '阻塞式 delegate 工具',
        desc: '复杂任务走 Smart 编排时，插件通过自带的 delegate 工具调用宿主子代理服务并等待真实结果返回，让 CTO 的验收有据可依。宿主原生 subagent 工具仅立刻返回启动回执，编排期间会被禁用。',
      },
      {
        title: '代码层强制硬上限',
        desc: '委派轮次与连续 worker 失败次数由插件代码直接计数并执行，不只靠提示词约束。一旦触及上限，delegate 会被直接拒绝，系统提示词切换为收尾总结通知。',
      },
      {
        title: '空白上下文压低委派成本',
        desc: '每个被委派的 worker 只接收拆出来的子任务，不背负完整主对话历史；日常简单消息被判为 Fast 后完全不会触发编排。',
      },
      {
        title: '在 /router status 一眼核验',
        desc: '查看 /router status 中的 Worker delegation: 行即可确认 worker 当前是固定在 Fast 链还是继承了 CTO 模型，同时可看到编排轮次与升级计数。',
      },
    ],
  },
  judge: {
    label: '04 · 裁判模式与超时',
    title: '为什么 decision 模式把超时下限抬高到 15 秒。',
    subtitle: '默认裁判复用你的 Fast 链 LLM，超时为 5,000 ms。切到决策模型可以省掉 JSON 解析步骤，但响应延迟特性完全不同。',
    metrics: [
      { value: '5,000 ms', label: 'LLM 裁判默认超时' },
      { value: '15,000 ms', label: 'decision 模式强制下限' },
      { value: '1.4–5.7 s', label: 'DSH 真实端点实测延迟' },
    ],
    modes: [
      {
        id: 'fast-chain',
        name: 'Fast 链复用',
        badge: '默认',
        desc: '直接复用平时干活的 Fast 模型链，无需额外凭据，端到端分类通常在 200 ms–2 s 完成。',
        config: 'routing.judge.mode = "fast-chain"',
      },
      {
        id: 'custom',
        name: '专用裁判链',
        badge: '可选',
        desc: '把判定单独指向一条有序模型链，适合你有特别信任的分类模型、想与执行层隔离的场景。',
        config: 'routing.judge.mode = "custom"',
      },
      {
        id: 'decision',
        name: '决策模型',
        badge: 'Beta',
        desc: 'TypeSafe Jev / System One 一类端点，直接返回带类型的选项与概率而非散文，彻底消除回复格式损坏的解析失败（每次约 $0.0001）。',
        config: 'routing.judge.mode = "decision"',
      },
    ],
    timeoutTitle: 'DSH 真实端点的实测结论',
    timeoutParagraphs: [
      '在 DeepSeek Harness 部署环境下对真实决策模型端点的实测中，协议正确，单次判定耗时 1.4–5.7 秒（更宽范围测试可达 6.6 秒）。若沿用 5,000 ms 默认值，实测中其中两次调用会被直接掐断 —— 因此在 decision 模式下，routing.judgeTimeout 的下限会被自动抬高到 15,000 ms。',
      '同时有一项务实观察：在这组 4 条 prompt 的 DSH 实测里，档位判定全部返回完全确定的结果，更像硬分类器而不是细腻的连续打分；只有编排信号呈现连续概率（0.10–0.83）。交互式写代码建议优先保持 fast-chain 或 custom，把 decision 留给后台或批量任务。',
    ],
    guards: [
      { key: 'routing.judgeTimeout', value: '5000 ms（decision 下限 15000）', desc: '单次裁判调用的等待上限，超时后沿可用性阶梯自动回落。' },
      { key: 'routing.judgeMaxTokens', value: '4000', desc: '单次裁判调用允许的最大输出 token 数。' },
      { key: 'routing.judgePromptCap', value: '6000 字符', desc: '发送给裁判的最大 prompt 字符数，避免长上下文放大判定成本。' },
    ],
    ladderTitle: '裁判可用性阶梯 —— 不卡死、不乱猜',
    ladder: [
      { step: '01', name: '已配置的裁判来源', desc: '优先调用你指定的 decision 或 custom 链，统一覆盖配置失效与调用期 429 / 5xx / 超时。' },
      { step: '02', name: '回落至 Fast 链 LLM 裁判', desc: '首选来源在本轮不可用时，同一轮内自动退回到 Fast 层的 LLM 裁判继续判定。' },
      { step: '03', name: '停止路由（透明直通）', desc: '若完全没有可用裁判，则改用你自己选定的会话模型、清除编排状态，且每个会话只提示一次。绝不伪造结论。' },
    ],
  },
  failover: {
    label: '05 · 故障转移与缓存',
    title: '同一轮内、同一档位无缝接管。',
    subtitle: '每条模型链放两到三个候选模型。某家触发限流、余额不足或服务端异常时，下一个健康模型立刻在同一轮内接手。',
    counterSummary: [
      { key: '5xx 首次冷却', value: '1m → 封顶 6h' },
      { key: '4xx / 额度冷却', value: '16m → 封顶 6h' },
      { key: '跨档位降级/升级', value: '绝不发生' },
    ],
    backoffTitle: '指数退避冷却阶梯',
    backoffDesc: '遇到 429 限流、402 余额不足（Insufficient Balance）、5xx 故障、配额或 Codex 用量耗尽以及 unsupported-model 时触发；任一次 2xx 成功响应即清除冷却。',
    backoffRows: [
      { category: '服务端错误（5xx）', start: '1m', progression: '1m → 4m → 16m → 1h04m → 4h16m → 封顶 6h' },
      { category: '客户端限制（429 / 402 / 配额 / 用量耗尽）', start: '16m', progression: '16m → 1h04m → 4h16m → 封顶 6h' },
      { category: '鉴权与配置错误（400 / 401）', start: '不进入冷却', progression: '立刻暴露报错，不掩盖无效 key 或错误配置' },
    ],
    backoffFootnote: '故障转移严格发生在同一档位链内 —— Smart 轮次绝不会悄悄掉到 Fast，Fast 轮次也不会自己跳去旗舰价位。',
    cacheTitle: '缓存感知切换',
    cacheDesc: '当 Fast 与 Smart 来自同一家服务商时，过早降级会打断热 prompt 缓存，反而比留在原模型更贵。',
    cacheBullets: [
      '同厂商配对时，有效 Smart 门槛 θ 会除以 sameFamilyPenalty（默认 1.5），降低无效来回切换。',
      '当 prompt 缓存仍处于热态时暂缓会话中途降级。',
      '配合 downgradeMemory（默认连续 2 次决定性 fast 才降级）与 minConfidence（低于 0.5 保持原位），消除反复抖动。',
    ],
  },
  commands: {
    label: '06 · 命令速查',
    title: 'DeepSeek Harness 内的全部斜杠命令。',
    subtitle: '档位预设与 /router config 修改会持久化写入 shift-router 命名空间；/router on 与 off 仅作用于当前会话。',
    colCommand: '命令',
    colScope: '作用域',
    colEffect: '说明',
    rows: [
      { cmd: '/router', scope: '只读', effect: '输出精简的一行当前状态。' },
      { cmd: '/router status  (/router stats)', scope: '只读', effect: '完整状态：档位预设（R → θ）、模型链、判定窗口（保持记作 h）、实际执行 vs 路由意图、Worker delegation:、切换次数、冷却倒计时、token 与可选美元成本统计。' },
      { cmd: '/router on  |  /router off', scope: '当前会话', effect: '开启或暂停当前会话的自动路由，无需卸载插件。' },
      { cmd: '/router eco  |  default  |  sport', scope: '持久化', effect: '切换 routing.economics.mode：eco（R=2，θ=0.5）、default（R=3，θ≈0.33）或 sport（R=5，θ=0.2）。' },
      { cmd: '/router allow-workers [on|off]', scope: '持久化', effect: '在 subagent-model-selection-settings 中授权或撤回 Fast 链子代理路由。' },
      { cmd: '/router orchestrate auto|off', scope: '持久化', effect: '开关复杂任务的「Smart 规划、Fast 执行」任务级编排。' },
      { cmd: '/router config', scope: '交互编辑', effect: '列出带编号的所有字段、当前值、可用 provider 及用法提示。' },
      { cmd: '/router config get <N|path>', scope: '只读', effect: '查看单个字段的当前值，例如 get routing.judgeTimeout。' },
      { cmd: '/router config set <N|path> <val>', scope: '持久化', effect: '保存字段覆盖项并即时生效（数组与对象 JSON 自动解析）。' },
      { cmd: '/router config set-fast <p/m>', scope: '持久化', effect: '将 Fast 模型链快捷替换为单个 provider/model。' },
      { cmd: '/router config set-smart <p/m>', scope: '持久化', effect: '将 Smart 模型链快捷替换为单个 provider/model。' },
      { cmd: '/router config unset <N|path>', scope: '持久化', effect: '清除用户层覆盖项，恢复为默认层配置。' },
      { cmd: '/router config diff', scope: '只读', effect: '列出用户层当前持有的全部覆盖项。' },
      { cmd: '/router verbose  (/router log)', scope: '当前会话', effect: '将对话流通知从「仅切换时输出」改为「每轮判定均输出 [shift-router] 记录」。' },
    ],
  },
  diff: {
    label: '07 · 版本差异',
    title: 'dsh-shift-router 与 pi-shift-router 的差异一览。',
    subtitle: '期望成本公式、三挡预设与故障转移阶梯完全同源，只针对 DeepSeek Harness 的宿主机制做了原生适配。',
    colArea: '维度',
    colPi: 'pi-shift-router',
    colDsh: 'dsh-shift-router',
    rows: [
      { area: '宿主与 Node.js', pi: 'pi-coding-agent · Node.js ≥ 24', dsh: 'DeepSeek Harness · Node.js ≥ 22' },
      { area: '安装命令', pi: 'pi install npm:pi-shift-router', dsh: 'dsh plugin --profile web add dsh-shift-router' },
      { area: '配置存储', pi: '用户 + 项目两层 JSON（/router config 向导）', dsh: 'shift-router 命名空间（GUI 卡片 + /router config + cordis.patch.yml）' },
      { area: '状态展示', pi: 'TUI 状态栏 + 行内 toast 提示', dsh: '直接写入对话流的 [shift-router] 行内通知' },
      { area: '子代理委派', pi: '依赖可选扩展 pi-subagents', dsh: '内置阻塞式 delegate 工具；编排期间禁用原生 subagent 工具' },
      { area: 'Worker 固定到 Fast', pi: '由 Fast 链直接指定', dsh: '通过 /router allow-workers 写入 subagent-model-selection-settings' },
      { area: '宿主 peerDependencies', pi: '@earendil-works/pi-tui', dsh: '@deepseek-ai/cordis、@deepseek-ai/dsh-llm、@deepseek-ai/schemastery' },
    ],
  },
  faq: {
    label: '常见问题',
    title: 'DeepSeek Harness 专属问题解答。',
    subtitle: '关于在 DSH 中运行 Shift Router 的高频细节。',
    countLabel: '个问题',
    counterNote: '对应 DeepSeek Harness 插件的实际运行契约。',
    items: [
      {
        q: 'dsh-shift-router 会自动路由 DeepSeek Harness 的子代理吗？',
        a: '不会。只有顶层 Agent 会经过每轮裁判，子代理默认保留自身模型。若想在复杂任务编排时让委派出去的 worker 跑便宜模型，请运行 /router allow-workers on。',
      },
      {
        q: '为什么必须运行 /router allow-workers on？',
        a: 'DeepSeek Harness 把子代理模型覆盖限制在自带的 subagent-model-selection-settings 白名单内，且默认关闭。/router allow-workers on 会帮你把 Fast 链路由写入白名单，让阻塞式 delegate 工具挑选健康的 Fast 模型；未开启时 worker 会继承 CTO 的 Smart 模型，/router status 会在 Worker delegation: 行里明确提示。',
      },
      {
        q: '为什么 decision 模式要把 judgeTimeout 下限抬到 15 秒而不是 5 秒？',
        a: '在 DeepSeek Harness 上对真实决策模型端点的实测耗时为 1.4–5.7 秒（更宽范围测试可达 6.6 秒）。默认的 5,000 ms 适合快模型 LLM 裁判，但会把较慢的决策调用直接掐断，因此 decision 模式下限提高到了 15,000 ms。',
      },
      {
        q: '改完 GUI 卡片或执行 /router config set 后，需要重启或开启 HMR 吗？',
        a: '不需要。两者共用同一个 shift-router 实时命名空间，保存后立即生效，不依赖 HMR。只有更新外部插件的编译产物（如 dist/index.js）时才需要重启 DeepSeek Harness。',
      },
      {
        q: '哪些报错会触发故障转移？Smart 轮次会中途降级到 Fast 吗？',
        a: '429 限流、402 余额不足、5xx 服务端错误、配额或 Codex 用量耗尽以及 unsupported-model 都会触发故障转移（5xx 从 1 分钟起退避，4xx 客户端限制从 16 分钟起退避，均封顶 6 小时）。400 / 401 鉴权配置错误不会触发切换，且重试严格留在同一档位内，Smart 轮次绝不会悄悄降到 Fast。',
      },
    ],
  },
  nextStep: {
    eyebrow: '下一步',
    title: '挑好你的 Fast 与 Smart 模型链。',
    desc: '按编码订阅套餐、本地显存量化模型、同厂商上下档位与跨服务商容灾方案，直接搭配一套适合 DeepSeek Harness 的双层模型。',
    modelsCta: '查看推荐模型配对',
    homeCta: '返回首页总览',
    githubCta: '前往 dsh-shift-router GitHub',
  },
};

export const dshTranslations: Record<Locale, DshPageTranslations> = {
  en,
  zh,
};

export function getDshTranslations(locale: Locale): DshPageTranslations {
  return dshTranslations[locale];
}
