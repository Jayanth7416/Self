const ESSAYS = [
  {
    id: 'architecture-of-taste',
    category: 'AI & Productivity',
    date: 'December 2, 2026',
    readTime: '7 min read',
    claps: 184,
    title: 'The Architecture of Taste: Why Software Craftsmanship Matters More When Code Is Free',
    subtitle:
      'When generation approaches zero marginal cost, the scarcest skill in engineering shifts from typing syntax to curating coherence, enforcing sharp invariants, and designing systems that feel effortless.',
    takeaway:
      '“When code becomes abundant, restraint becomes the ultimate engineering superpower.”',
    content: `
      <p class="lead">
        For decades, software engineering was gated by typing speed, syntax fluency, and boilerplate endurance. If you could wire up an API, write three layers of DTOs, and keep a build green, you shipped. Today, an autonomous coding agent can scaffold a working service, a test harness, and a migration script before your coffee cools.
      </p>
      <p>
        Yet anyone who has inherited an AI-accelerated codebase knows the eerie truth: <strong>abundance does not automatically produce quality.</strong> In fact, when generating plausible code costs fractions of a cent, the bottleneck moves violently upstream—to <em>taste</em>.
      </p>

      <h2 id="curation-over-construction">1. Curation Over Construction</h2>
      <p>
        Think of the difference between a bricklayer and an architectural editor. When bricks were expensive, laying them neatly was the entire job. Now that bricks materialize instantly, the decisive skill is knowing which walls should never be built in the first place.
      </p>
      <blockquote>
        “A great engineer in the agent era isn’t measured by lines merged per week—they are measured by how small, legible, and inevitable the final diff feels.”
      </blockquote>
      <p>
        Taste in software is not decorative elitism. It is practical pattern recognition: noticing that two slightly different abstractions are actually the same concept, refusing a premature event bus, or insisting on an error message that tells a tired operator <em>exactly</em> what failed and how to recover.
      </p>

      <h2 id="three-layer-verification-pyramid">2. The 3-Layer Verification Pyramid</h2>
      <p>
        Because agents move fast, high-craft teams replace ad-hoc code review with a deliberate verification pyramid that catches subtle defects before a human ever spends attention on style:
      </p>
      <div class="callout-grid">
        <div class="callout-box">
          <h4>⚡ Layer 1: Mechanical Invariants</h4>
          <p>Strict type boundaries, schema contracts, and deterministic linters that reject invalid states before execution.</p>
        </div>
        <div class="callout-box">
          <h4>🧪 Layer 2: Behavioral Probes</h4>
          <p>Integration tests and property checks against real edge cases—empty payloads, race conditions, and partial timeouts.</p>
        </div>
        <div class="callout-box">
          <h4>🧭 Layer 3: Human Architecture Gate</h4>
          <p>Human sign-off focused exclusively on data ownership, failure blast radius, and long-term operational simplicity.</p>
        </div>
      </div>

      <h2 id="zero-bloat-diff-discipline">3. Zero-Bloat Diff Discipline</h2>
      <p>
        Every line of code you accept is a line you will eventually debug at 2 AM or re-explain to an agent six months from now. Treat generated diffs with editorial ruthlessness:
      </p>
      <div class="code-block">// Low-Taste Merge: 4 files, 180 lines, hidden retry loop + silent catch
try {
  await syncUserCache(id);
} catch (e) {
  console.warn("ignored", e); // Silent failure hides data drift!
}

// High-Taste Merge: Explicit invariant + bounded retry + observable failure
await retryWithBackoff(() => syncUserCache(id), {
  maxAttempts: 3,
  idempotencyKey: &#96;sync:${id}:${version}&#96;,
  onExhausted: (err) => metrics.increment("cache_sync_failed", { id, err })
});</div>

      <h2 id="sensory-polish-in-tools">4. Sensory Polish Is a Competitive Moat</h2>
      <p>
        Look at the tools people genuinely love—Linear, Stripe’s docs, or a crisp CLI with instant feedback. None of them feel assembled by committee. They obey keyboard shortcuts, respond in under 16 milliseconds, and respect the user’s focus. When every competitor can generate generic CRUD screens overnight, <strong>craft and responsiveness become the primary moat.</strong>
      </p>
    `
  },
  {
    id: 'copilot-paradox-ai-agents',
    category: 'AI & Productivity',
    date: 'November 2, 2026',
    readTime: '8 min read',
    claps: 142,
    title: 'The Co-Pilot Paradox: How AI Agents Are Rewiring Daily Workflows (And What Still Needs a Human Touch)',
    subtitle:
      'We are moving from prompt-and-paste chatbots to autonomous agents that read context, execute tools, and iterate. When execution becomes cheap, human taste, problem framing, and verification become the ultimate bottlenecks.',
    takeaway:
      '“AI agents don’t eliminate the need for senior judgment—they remove the friction that used to hide whether you had clear judgment in the first place.”',
    content: `
      <p class="lead">
        For the past three years, most knowledge workers interacted with AI like an eager intern sitting behind a glass window: you slid a prompt under the door, waited ten seconds, and copied a block of text or code back into your editor. If the output broke, you became the human clipboard—shuttling stack traces and clarifications back and forth.
      </p>
      <p>
        That era is rapidly ending. In 2026, the unit of AI interaction is no longer a <em>chat turn</em>; it is a <strong>closed-loop agentic workflow</strong>. Modern agents inspect repositories, run test suites, query live databases, verify their own hypotheses, and surface pull requests or structured artifacts ready for review.
      </p>
      <p>
        Yet this leap in autonomy has introduced what many builders now call <strong>The Co-Pilot Paradox</strong>: the faster an agent can generate a 500-line change or a 10-page strategy brief, the more precious—and exhausting—human verification, architectural taste, and problem framing become.
      </p>

      <h2 id="from-chatbots-to-closed-loops">1. From Chatbots to Closed-Loop Agents</h2>
      <p>
        Why does an agent feel fundamentally different from a chat assistant? Because a chatbot only predicts text, whereas an agent operates inside an <strong>Observe → Plan → Act → Verify</strong> loop.
      </p>
      <div class="code-block">// Traditional Chat Loop (Human as Router)
Human writes prompt -> LLM outputs code -> Human pastes & runs tests -> Human copies error -> LLM guesses fix

// Autonomous Agent Loop (Human as Director)
Human defines goal & constraints
  └─> Agent inspects codebase & schema
  └─> Agent edits files & runs test suite
  └─> Agent catches failure, reads logs, and self-corrects
  └─> Human reviews verified diff & architectural trade-offs</div>
      <p>
        When an AI can run the compiler, inspect the DOM, or query a staging table directly, roughly 70% of the tedious "glue work" evaporates. You stop micromanaging syntax and start managing outcomes.
      </p>

      <h2 id="where-agents-deliver-leverage">2. Where Agents Actually Deliver 10x Leverage</h2>
      <p>
        Not all tasks benefit equally from delegation. Across software engineering, data analytics, and product operations, autonomous agents consistently shine in four high-friction zones:
      </p>
      <div class="callout-grid">
        <div class="callout-box">
          <h4>🔍 Contextual Archaeology</h4>
          <p>Tracing how a legacy feature works across 40 files, summarizing git blame history, or mapping undocumented API payloads in minutes instead of an afternoon.</p>
        </div>
        <div class="callout-box">
          <h4>🧪 Verification &amp; Edge-Case Scaffolding</h4>
          <p>Writing property-based tests, generating realistic mock fixtures, and reproducing subtle regression bugs from a raw stack trace.</p>
        </div>
        <div class="callout-box">
          <h4>🔄 Multi-File Migrations</h4>
          <p>Upgrading SDK versions, converting REST endpoints to typed schemas, or standardizing design tokens across dozens of components.</p>
        </div>
        <div class="callout-box">
          <h4>📊 First-Draft Synthesis</h4>
          <p>Turning messy incident logs, customer interview transcripts, or SQL query outputs into structured post-mortems and executive briefs.</p>
        </div>
      </div>

      <h2 id="the-copilot-paradox">3. The Co-Pilot Paradox: When Generation Outpaces Comprehension</h2>
      <p>
        Here is the trap that catches almost every team adopting agentic workflows: <strong>writing code or prose was never the sole bottleneck—understanding the system was.</strong>
      </p>
      <blockquote>
        “If an agent writes 1,000 lines of plausible-looking code in two minutes, and it takes you 45 minutes to mentally model its subtle failure modes, velocity hasn’t necessarily increased—cognitive load has just shifted from creation to auditing.”
      </blockquote>
      <p>
        When generation cost drops near zero, teams risk flooding their repositories and roadmaps with what engineers call <em>high-plausibility debt</em>: solutions that pass happy-path tests today but introduce redundant abstractions, leaky state, or subtly misaligned business logic tomorrow.
      </p>

      <h2 id="what-still-needs-human-touch">4. What Still Demands a Human Touch</h2>
      <p>
        So where does the human remain irreplaceable? The boundary isn't defined by how "hard" a math or syntax problem is—it is defined by <strong>accountability, ambiguity, and taste</strong>.
      </p>
      <div class="comparison-table-wrap">
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>AI Agent Strength</th>
              <th>Irreplaceable Human Touch</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Problem Framing</strong></td>
              <td>Solving a well-specified ticket rapidly</td>
              <td>Deciding <em>which</em> problem is worth solving—or deleting the feature entirely</td>
            </tr>
            <tr>
              <td><strong>System Architecture</strong></td>
              <td>Implementing patterns already present in the repo</td>
              <td>Knowing when the existing pattern has hit a scaling wall and needs a paradigm shift</td>
            </tr>
            <tr>
              <td><strong>User Empathy</strong></td>
              <td>Generating polished UI layouts &amp; microcopy</td>
              <td>Feeling the subtle frustration of a workflow that is technically correct but emotionally clunky</td>
            </tr>
            <tr>
              <td><strong>Risk &amp; Accountability</strong></td>
              <td>Flagging known security anti-patterns</td>
              <td>Making high-stakes trade-offs between speed, compliance, cost, and customer trust</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="daily-playbook">5. A Practical Playbook for Working with Agents</h2>
      <p>
        The most effective practitioners in 2026 treat AI agents neither as magic oracles nor as threats, but as high-throughput junior partners. Three habits separate high-signal operators from the rest:
      </p>
      <ol>
        <li><strong>Write Specs, Not Just Prompts:</strong> Spend five extra minutes defining invariants, non-goals, and edge cases upfront. Agents amplify clarity just as fast as they amplify vagueness.</li>
        <li><strong>Keep Diffs Small and Verifiable:</strong> Ask agents to work in incremental checkpoints with automated tests rather than monolithic 30-file rewrites.</li>
        <li><strong>Protect Deep Thinking Blocks:</strong> Don't let parallel agent tabs turn your workday into a frantic casino of context-switching. Use agents to clear the brush so you can spend <em>more</em> uninterrupted hours on architecture, strategy, and craft.</li>
      </ol>
      <p>
        Ultimately, AI agents are the greatest leverage multiplier we have ever seen for curiosity. They reward builders who ask sharper questions, care deeply about how things work under the hood, and bring unmistakable human taste to everything they ship.
      </p>
    `
  },
  {
    id: 'boring-architecture-wins',
    category: 'Systems & Engineering',
    date: 'October 24, 2026',
    readTime: '6 min read',
    claps: 98,
    title: "Why 'Boring' Architecture Wins at 3 AM: Hidden Lessons from Debugging Production at Scale",
    subtitle:
      'Every distributed queue, custom cache layer, and microservice boundary feels clever on a whiteboard—until a cascading timeout wakes you up on a Sunday morning.',
    takeaway:
      '“Complexity is a loan you take out during design time and pay back with interest during incident response.”',
    content: `
      <p class="lead">
        There is a specific moment in every software engineer’s career when their taste in architecture permanently changes. It rarely happens at a conference or while reading a whitepaper. It happens at 3:14 AM while staring at a dashboard where three services are healthy, two queues are backed up, and customers cannot check out.
      </p>
      <p>
        In the daylight of a design review, novel abstractions feel empowering. At 3 AM, during a partial network partition, <strong>predictability is the only currency that matters</strong>.
      </p>

      <h2 id="innovation-tokens">1. Spend Your Innovation Tokens Wisely</h2>
      <p>
        Every engineering system has a finite budget for operational novelty. When you choose a battle-tested relational database, a monolith or modular service, and standard synchronous RPCs, you inherit decades of community knowledge about how those tools fail.
      </p>
      <blockquote>
        “Boring technology doesn’t mean stagnant technology. It means technology whose failure modes are already well-understood.”
      </blockquote>

      <h2 id="observability-over-cleverness">2. Design for Debuggability, Not Just Throughput</h2>
      <p>
        Before adding an asynchronous event bus or a multi-tiered caching layer, ask one question: <em>Can a tired engineer trace a single user request from ingress to database row in under 60 seconds?</em>
      </p>
      <ul>
        <li><strong>Propagate correlation IDs everywhere:</strong> Every log line, background job, and SQL comment should carry the originating request ID.</li>
        <li><strong>Prefer idempotent state transitions:</strong> When a job fails halfway through, retrying it should be safe and deterministic.</li>
        <li><strong>Make backpressure visible:</strong> Silent retries and unbounded in-memory queues turn minor hiccups into total outages.</li>
      </ul>

      <h2 id="the-senior-litmus-test">3. The Senior Engineer Litmus Test</h2>
      <p>
        Junior engineers often prove their skill by showing how sophisticated a system they can build. Principal engineers prove their value by showing how much accidental complexity they can safely delete while still meeting every business SLA.
      </p>
    `
  },
  {
    id: 'reclaiming-deep-work',
    category: 'Focus & Psychology',
    date: 'October 12, 2026',
    readTime: '5 min read',
    claps: 119,
    title: 'Reclaiming Deep Focus in an Always-On World: The Hidden Cost of Attention Residue',
    subtitle:
      'Why a 30-second Slack check during a coding or writing session actually costs you 22 minutes of cognitive clarity—and how to design rituals that protect flow.',
    takeaway:
      '“You cannot produce timeless work on a fragmented timeline. Protecting your attention is no longer a productivity hack; it is a survival skill.”',
    content: `
      <p class="lead">
        Look at a typical knowledge worker’s calendar and it might look half-empty: a standup at 10:00, a sync at 1:30, a quick review at 3:30. Yet by 5:00 PM, they feel completely drained and haven't made a dent in their hardest problem.
      </p>
      <p>
        The culprit is what cognitive psychologist Sophie Leroy termed <strong>Attention Residue</strong>. When you switch from Task A (reviewing a Slack thread) to Task B (architecting a system), a substantial portion of your working memory remains stuck processing Task A for up to 20 minutes.
      </p>

      <h2 id="the-myth-of-quick-checks">1. The Myth of the “Quick Check”</h2>
      <p>
        There is no such thing as a harmless 15-second glance at your inbox during deep work. Even if you don't reply, seeing an unresolved question loads a background thread into your prefrontal cortex.
      </p>
      <blockquote>
        “Treating your mind like an interrupt-driven CPU with zero context-switch overhead is the fastest path to shallow output and chronic burnout.”
      </blockquote>

      <h2 id="three-rituals-for-flow">2. Three Rituals That Actually Protect Flow</h2>
      <ol>
        <li><strong>The 90-Minute Airlock:</strong> Start the day with 90 minutes of creation <em>before</em> opening chat or email. Solve your hardest problem while your mental RAM is completely clean.</li>
        <li><strong>Batch Asynchronous Communication:</strong> Check messages at deliberate intervals (e.g., 11:30 AM and 4:00 PM) rather than keeping notification badges pulsing in your peripheral vision.</li>
        <li><strong>Leave a “Breadcrumb” When Stopping:</strong> End every deep-work session by writing a two-sentence note on the exact next step. Tomorrow morning’s ramp-up time drops from 25 minutes to 90 seconds.</li>
      </ol>
    `
  },
  {
    id: 'modern-data-stack-diet',
    category: 'Data & Cloud',
    date: 'September 29, 2026',
    readTime: '7 min read',
    claps: 87,
    title: 'The Modern Data Stack Diet: Cutting Cloud Warehouse Costs Without Slowing Down Analytics',
    subtitle:
      'How pragmatic teams are replacing bloated full-table refreshes and sprawling DAGs with incremental partitioning, clustering, and disciplined SQL hygiene.',
    takeaway:
      '“The cheapest query is the one that only scans the bytes that actually changed today.”',
    content: `
      <p class="lead">
        Cloud data warehouses made it effortlessly easy to spin up petabyte-scale compute in seconds. Unfortunately, they also made it effortlessly easy to accidentally run a full-table scan across three years of raw event logs every 15 minutes to power an executive dashboard that three people view once a week.
      </p>

      <h2 id="where-cloud-spend-leaks">1. Where 80% of Warehouse Spend Leaks</h2>
      <p>
        When teams audit their cloud analytics bill, the culprit is rarely exotic machine learning workloads. It is almost always three mundane patterns:
      </p>
      <ul>
        <li><strong>Unpartitioned <code>SELECT *</code> downstream views</strong> that scan terabytes of historical data for every BI refresh.</li>
        <li><strong>Full-refresh transformations</strong> rebuilding multi-year fact tables from scratch instead of merging incremental partitions.</li>
        <li><strong>High-cardinality joins prior to filtering</strong> that explode intermediate shuffle memory.</li>
      </ul>

      <h2 id="three-high-roi-fixes">2. Three High-ROI Patterns That Pay Off Immediately</h2>
      <div class="code-block">-- Instead of rebuilding the entire table daily:
-- Filter strictly on the partition column + cluster keys
SELECT
  event_date,
  user_id,
  COUNTIF(event_type = 'checkout_completed') AS conversions
FROM &#96;analytics_prod.events_partitioned&#96;
WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY)
GROUP BY event_date, user_id;</div>
      <p>
        By combining <strong>date partitioning</strong>, <strong>clustering on high-filter columns</strong>, and <strong>incremental merge models</strong>, most data teams can cut compute spend by 40–65% in a single sprint—while making dashboards noticeably snappier for end users.
      </p>
    `
  }
];

const SIMULATOR_TASKS = [
  {
    id: 'log-triage',
    title: 'Incident Log Triage & Root-Cause Search',
    badge: 'Agent-Heavy (85%)',
    badgeClass: 'agent-heavy',
    desc: 'Agent correlates stack traces, recent commits, and metrics; human validates the final root-cause hypothesis.',
    hoursSaved: 3.0,
    focusBoost: 9,
    enabled: true
  },
  {
    id: 'test-scaffolding',
    title: 'Unit & Edge-Case Test Generation',
    badge: 'Agent-Heavy (80%)',
    badgeClass: 'agent-heavy',
    desc: 'Agent generates property tests and regression suites; human reviews assertion quality and business invariants.',
    hoursSaved: 3.5,
    focusBoost: 11,
    enabled: true
  },
  {
    id: 'multi-file-refactor',
    title: 'SDK Upgrades & Multi-File Refactoring',
    badge: 'Hybrid Loop (65%)',
    badgeClass: 'hybrid',
    desc: 'Agent executes mechanical migrations across files and runs typechecks; human approves API boundaries.',
    hoursSaved: 2.5,
    focusBoost: 8,
    enabled: true
  },
  {
    id: 'data-pipeline-sql',
    title: 'Data Cleaning & SQL Query Optimization',
    badge: 'Hybrid Loop (70%)',
    badgeClass: 'hybrid',
    desc: 'Agent profiles schema and rewrites partition-pruned queries; human verifies metric definitions.',
    hoursSaved: 2.5,
    focusBoost: 10,
    enabled: true
  },
  {
    id: 'system-arch',
    title: 'System Architecture & Trade-Off Design',
    badge: 'Human-Core (25% AI)',
    badgeClass: 'human-core',
    desc: 'Agent drafts sequence diagrams and explores options; human owns failure-mode judgment and long-term simplicity.',
    hoursSaved: 1.0,
    focusBoost: 5,
    enabled: false
  },
  {
    id: 'product-strategy',
    title: 'Problem Framing & User Empathy',
    badge: 'Human-Core (15% AI)',
    badgeClass: 'human-core',
    desc: 'Agent synthesizes user feedback clusters; human decides what NOT to build and shapes the product soul.',
    hoursSaved: 1.0,
    focusBoost: 4,
    enabled: false
  }
];

const AGENT_SCENARIOS = [
  {
    id: 'n-plus-one-outage',
    label: '1. Checkout N+1 Latency Spike',
    logs: [
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'P99 latency on POST /api/checkout jumped from 140ms to 3,420ms after release v4.18.2.' },
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'SQL trace shows 84 sequential SELECT queries on `order_promotions` per cart.' },
      { stage: 1, tag: 'PLAN', cls: 'plan', text: 'Hypothesis: ORM lazy-loading inside loop. Plan: batch-fetch promotions via WHERE order_id IN (...) and add regression latency test.' },
      { stage: 2, tag: 'ACT', cls: 'act', text: 'Patched services/checkout_loader.ts (-14 / +9 lines) to prefetch promotions in a single round-trip.' },
      { stage: 3, tag: 'VERIFY', cls: 'verify', text: 'Executed 42 checkout integration tests + k6 load probe. Query count dropped 84 -> 2; P99 latency: 118ms (PASS).' },
      { stage: 4, tag: 'GATE', cls: 'gate', text: 'Awaiting Human Judgment Gate: Choose caching strategy before merge.' }
    ],
    diff: [
      { type: 'ctx', text: '@@ services/checkout_loader.ts @@' },
      { type: 'del', text: '- for (const item of cart.items) {' },
      { type: 'del', text: '-   item.promo = await db.promotions.findBySku(item.sku);' },
      { type: 'del', text: '- }' },
      { type: 'add', text: '+ const skus = [...new Set(cart.items.map(i => i.sku))];' },
      { type: 'add', text: '+ const promoMap = await db.promotions.findBatchBySkus(skus);' },
      { type: 'add', text: '+ cart.items.forEach(item => { item.promo = promoMap.get(item.sku) ?? null; });' }
    ],
    gateQuestion: 'Batch query fixes the N+1 outage. Should we also add a distributed Redis cache on promotions right now?',
    optionA: {
      label: 'Ship Batch Query Only (Boring Architecture)',
      summary: 'Kept the database as the single source of truth. Zero cache invalidation bugs during flash sales.',
      metrics: ['P99 Latency: 118ms', 'Infra Complexity: Minimal', '3 AM Risk: Very Low']
    },
    optionB: {
      label: 'Add 60s Redis Cache Layer Immediately',
      summary: 'P99 drops to 42ms, but requires cache-busting hooks when merchandising updates promo rules.',
      metrics: ['P99 Latency: 42ms', 'Infra Complexity: +1 Redis dependency', '3 AM Risk: Medium (stale promos)']
    }
  },
  {
    id: 'schema-partition-audit',
    label: '2. Warehouse Cost Runaway ($14k/mo)',
    logs: [
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'BigQuery billing alert: daily BI refresh scanning 4.8 TB across `events_raw`.' },
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'Found unpartitioned SELECT * view `v_daily_funnel` running every 15 minutes.' },
      { stage: 1, tag: 'PLAN', cls: 'plan', text: 'Plan: replace view with incremental partition-pruned model filtered on event_date + clustered by user_id.' },
      { stage: 2, tag: 'ACT', cls: 'act', text: 'Updated models/marts/daily_funnel.sqlx to enforce partition filter & explicit column projection.' },
      { stage: 3, tag: 'VERIFY', cls: 'verify', text: 'Dry-run bytes scanned fell from 4,820 GB to 19.4 GB (-99.6%). Schema parity verified against staging.' },
      { stage: 4, tag: 'GATE', cls: 'gate', text: 'Awaiting Human Judgment Gate: Confirm refresh cadence & retention SLA.' }
    ],
    diff: [
      { type: 'ctx', text: '@@ models/marts/daily_funnel.sqlx @@' },
      { type: 'del', text: '- SELECT * FROM analytics.events_raw' },
      { type: 'del', text: '- WHERE timestamp >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 365 DAY);' },
      { type: 'add', text: '+ SELECT event_date, user_id, event_type, revenue_cents' },
      { type: 'add', text: '+ FROM analytics.events_partitioned' },
      { type: 'add', text: '+ WHERE event_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY);' }
    ],
    gateQuestion: 'Partition pruning cuts scan cost by 99.6%. How should we schedule downstream dashboard refreshes?',
    optionA: {
      label: 'Hourly Incremental Merge + 7-Day Window',
      summary: 'Cuts monthly warehouse bill by ~62% while preserving fresh hourly product analytics.',
      metrics: ['Monthly Savings: $8,700', 'Scan Size: 19.4 GB', 'Freshness: 60 min']
    },
    optionB: {
      label: 'Keep 15-Min Schedule on Partitioned Table',
      summary: 'Preserves near-real-time executive tiles while still eliminating 95% of historical scan waste.',
      metrics: ['Monthly Savings: $7,100', 'Scan Size: 19.4 GB', 'Freshness: 15 min']
    }
  },
  {
    id: 'auth-token-race',
    label: '3. Concurrent Token Refresh Race',
    logs: [
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'Mobile clients randomly receive HTTP 401 when firing 3 parallel API requests on wake.' },
      { stage: 0, tag: 'OBSERVE', cls: 'observe', text: 'Rotating refresh token invalidated by request #1 before requests #2 and #3 complete.' },
      { stage: 1, tag: 'PLAN', cls: 'plan', text: 'Plan: coalesce concurrent refresh calls in-flight via shared promise mutex + add concurrency test.' },
      { stage: 2, tag: 'ACT', cls: 'act', text: 'Edited auth/token_client.ts to share a single pending `refreshPromise` across callers.' },
      { stage: 3, tag: 'VERIFY', cls: 'verify', text: 'Simulated 25 parallel 401 bursts: 1 refresh call issued, 25/25 requests retried & succeeded.' },
      { stage: 4, tag: 'GATE', cls: 'gate', text: 'Awaiting Human Judgment Gate: Approve client vs. server grace-window trade-off.' }
    ],
    diff: [
      { type: 'ctx', text: '@@ auth/token_client.ts @@' },
      { type: 'del', text: '- async function getFreshToken() { return await postRefresh(); }' },
      { type: 'add', text: '+ let inflightRefresh: Promise<string> | null = null;' },
      { type: 'add', text: '+ async function getFreshToken() {' },
      { type: 'add', text: '+   if (!inflightRefresh) inflightRefresh = postRefresh().finally(() => inflightRefresh = null);' },
      { type: 'add', text: '+   return inflightRefresh;' },
      { type: 'add', text: '+ }' }
    ],
    gateQuestion: 'Client-side request coalescing stops parallel browser races. Should we also add a 10s server-side token grace window?',
    optionA: {
      label: 'Client Coalescing + 10s Server Grace Window',
      summary: 'Protects multi-tab users and flaky mobile networks with zero duplicate sign-outs.',
      metrics: ['401 Spikes: -99.8%', 'Multi-Tab Safe: Yes', 'Security Trade-off: 10s bounded']
    },
    optionB: {
      label: 'Strict Single-Use Rotation (Client Coalescing Only)',
      summary: 'Maximizes token theft detection across devices, though two separate browser tabs may occasionally race.',
      metrics: ['401 Spikes: -88%', 'Multi-Tab Safe: Partial', 'Security Trade-off: Strictest']
    }
  }
];

const GRAPH_NODES = [
  {
    id: 'architecture-of-taste',
    label: 'Architecture of Taste',
    type: 'Essay',
    x: 200,
    y: 95,
    r: 22,
    essayId: 'architecture-of-taste',
    desc: 'Why software craftsmanship, curation, and zero-bloat diffs matter even more when code generation approaches zero cost.'
  },
  {
    id: 'copilot-paradox-ai-agents',
    label: 'Co-Pilot Paradox',
    type: 'Essay',
    x: 450,
    y: 75,
    r: 22,
    essayId: 'copilot-paradox-ai-agents',
    desc: 'How closed-loop agents shift the bottleneck from typing syntax to verification, problem framing, and accountability.'
  },
  {
    id: 'boring-architecture-wins',
    label: 'Boring Architecture',
    type: 'Essay',
    x: 710,
    y: 110,
    r: 22,
    essayId: 'boring-architecture-wins',
    desc: 'Spending innovation tokens wisely so systems remain legible and debuggable at 3 AM.'
  },
  {
    id: 'reclaiming-deep-work',
    label: 'Deep Focus Rituals',
    type: 'Essay',
    x: 220,
    y: 315,
    r: 22,
    essayId: 'reclaiming-deep-work',
    desc: 'Eliminating attention residue from constant context switching to protect uninterrupted engineering flow.'
  },
  {
    id: 'modern-data-stack-diet',
    label: 'Data Stack Diet',
    type: 'Essay',
    x: 690,
    y: 315,
    r: 22,
    essayId: 'modern-data-stack-diet',
    desc: 'Cutting 40–65% of cloud warehouse waste with partitioning, clustering, and incremental SQL.'
  },
  {
    id: 'concept-verification',
    label: 'Verification Pyramid',
    type: 'Mental Model',
    x: 335,
    y: 205,
    r: 16,
    essayId: 'architecture-of-taste',
    desc: 'Types + behavioral probes + human architecture gates catch subtle defects without slowing agent velocity.'
  },
  {
    id: 'concept-human-gate',
    label: 'Human Judgment Gate',
    type: 'Mental Model',
    x: 565,
    y: 205,
    r: 16,
    essayId: 'copilot-paradox-ai-agents',
    desc: 'The strategic checkpoint where humans decide invariants, risk blast radius, and what NOT to build.'
  },
  {
    id: 'concept-attention',
    label: 'Attention Residue',
    type: 'Mental Model',
    x: 110,
    y: 205,
    r: 15,
    essayId: 'reclaiming-deep-work',
    desc: 'Cognitive tax left behind by micro-interruptions—amplified if parallel agent tabs fragment your focus.'
  },
  {
    id: 'concept-tokens',
    label: 'Innovation Tokens',
    type: 'Mental Model',
    x: 790,
    y: 215,
    r: 15,
    essayId: 'boring-architecture-wins',
    desc: 'Your finite budget for novelty. Save it for differentiating product value, not custom plumbing.'
  },
  {
    id: 'concept-craft',
    label: 'Restraint & Taste',
    type: 'Mental Model',
    x: 450,
    y: 345,
    r: 17,
    essayId: 'architecture-of-taste',
    desc: 'Deleting unnecessary abstractions, queries, and features is the highest-leverage form of engineering.'
  }
];

const GRAPH_EDGES = [
  ['architecture-of-taste', 'concept-verification'],
  ['architecture-of-taste', 'concept-craft'],
  ['architecture-of-taste', 'copilot-paradox-ai-agents'],
  ['copilot-paradox-ai-agents', 'concept-verification'],
  ['copilot-paradox-ai-agents', 'concept-human-gate'],
  ['copilot-paradox-ai-agents', 'concept-attention'],
  ['boring-architecture-wins', 'concept-human-gate'],
  ['boring-architecture-wins', 'concept-tokens'],
  ['boring-architecture-wins', 'concept-craft'],
  ['reclaiming-deep-work', 'concept-attention'],
  ['reclaiming-deep-work', 'concept-craft'],
  ['modern-data-stack-diet', 'concept-tokens'],
  ['modern-data-stack-diet', 'concept-craft'],
  ['modern-data-stack-diet', 'concept-human-gate']
];

const THEMES = [
  { id: 'dark', label: 'Obsidian Studio' },
  { id: 'light', label: 'Warm Paper' },
  { id: 'terminal', label: 'Midnight Phosphor' },
  { id: 'dusk', label: 'Solarized Dusk' }
];

const FONT_SCALES = ['sm', 'md', 'lg'];

function safeGetJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

function stripHTML(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return (div.textContent || div.innerText || '').replace(/\s+/g, ' ').trim();
}

let currentEssayId = ESSAYS[0].id;
let activeCategory = 'all';
let archiveQuery = '';
let bookmarkedIds = new Set(safeGetJSON('sc_bookmarks', []));
let clapCounts = safeGetJSON('sc_claps', {});
let savedHighlights = safeGetJSON('sc_highlights', []);
let teamSize = 5;

// Audio Narration state
let audioBlocks = [];
let audioBlockIndex = 0;
let audioPlaying = false;
let audioRates = [1, 1.25, 1.5];
let audioRateIdx = 0;

// Ambient Synth state
let audioCtx = null;
let masterGain = null;
let synthNodes = [];
let ambientActive = false;

// Agent Sandbox state
let currentScenarioId = AGENT_SCENARIOS[0].id;
let agentTimers = [];
let agentRunning = false;

// Graph state
let selectedGraphNodeId = GRAPH_NODES[0].id;

// Canvas state
let heroCanvasController = null;

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2500);
}

/* ===========================
   1. Interactive Hero Canvas
   =========================== */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  const hero = document.getElementById('articleHero');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let particles = [];
  let pointer = { x: -9999, y: -9999 };
  let isVisible = true;
  let rafId = null;
  let accentColor = '#818cf8';
  let secondaryColor = '#38bdf8';

  function refreshColors() {
    const styles = getComputedStyle(document.documentElement);
    accentColor = styles.getPropertyValue('--accent-primary').trim() || '#818cf8';
    secondaryColor = styles.getPropertyValue('--accent-secondary').trim() || '#38bdf8';
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 260);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(54, Math.max(24, Math.floor(width / 24)));
    particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 1.8,
      alt: idx % 3 === 0
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 130) {
          p.x -= (dx / dist) * 0.45;
          p.y -= (dy / dist) * 0.45;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.alt ? secondaryColor : accentColor;
      ctx.globalAlpha = 0.55;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 128) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = accentColor;
          ctx.globalAlpha = (1 - d / 128) * 0.24;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const pd = Math.hypot(p.x - pointer.x, p.y - pointer.y);
      if (pd < 150) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = secondaryColor;
        ctx.globalAlpha = (1 - pd / 150) * 0.38;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    if (!reducedMotion && isVisible) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });

  hero.addEventListener('mouseleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  window.addEventListener('resize', () => {
    resize();
    if (reducedMotion) drawFrame();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(drawFrame);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
    observer.observe(hero);
  }

  refreshColors();
  resize();
  drawFrame();

  heroCanvasController = {
    refreshColors: () => {
      refreshColors();
      if (reducedMotion) drawFrame();
    }
  };
}

/* ===========================
   2. Theme Studio, Font Scale & Zen Mode
   =========================== */
function applyTheme(themeId, announce = false) {
  const valid = THEMES.find((t) => t.id === themeId) || THEMES[0];
  document.documentElement.setAttribute('data-theme', valid.id);
  safeSetItem('sc_theme', valid.id);
  if (heroCanvasController) heroCanvasController.refreshColors();
  if (announce) showToast(`Theme: ${valid.label}`);
}

function initThemeAndTypography() {
  let savedTheme = 'dark';
  let savedScale = 'md';
  try {
    savedTheme = localStorage.getItem('sc_theme') || 'dark';
    savedScale = localStorage.getItem('sc_font_scale') || 'md';
  } catch {
    savedTheme = 'dark';
  }
  applyTheme(savedTheme, false);
  if (!FONT_SCALES.includes(savedScale)) savedScale = 'md';
  document.documentElement.setAttribute('data-font-scale', savedScale);

  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const idx = THEMES.findIndex((t) => t.id === current);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id, true);
  });

  document.getElementById('fontDecBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-font-scale') || 'md';
    const idx = FONT_SCALES.indexOf(current);
    const next = FONT_SCALES[Math.max(0, idx - 1)];
    document.documentElement.setAttribute('data-font-scale', next);
    safeSetItem('sc_font_scale', next);
    showToast(`Reading size: ${next.toUpperCase()}`);
  });

  document.getElementById('fontIncBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-font-scale') || 'md';
    const idx = FONT_SCALES.indexOf(current);
    const next = FONT_SCALES[Math.min(FONT_SCALES.length - 1, idx + 1)];
    document.documentElement.setAttribute('data-font-scale', next);
    safeSetItem('sc_font_scale', next);
    showToast(`Reading size: ${next.toUpperCase()}`);
  });

  const zenBtn = document.getElementById('zenModeBtn');
  zenBtn.addEventListener('click', () => {
    const active = document.body.classList.toggle('zen-mode');
    zenBtn.classList.toggle('active', active);
    showToast(active ? 'Zen Reading Mode enabled (ESC to exit)' : 'Studio layout restored');
  });
}

/* ===========================
   3. Neural Essay Audio Narrator
   =========================== */
function clearSpeakingHighlight() {
  document.querySelectorAll('#articleContent .speaking-active').forEach((el) => {
    el.classList.remove('speaking-active');
  });
}

function stopAudioNarration(resetText = true) {
  audioPlaying = false;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  clearSpeakingHighlight();
  const playBtn = document.getElementById('audioPlayBtn');
  const progress = document.getElementById('audioProgressFill');
  const status = document.getElementById('audioStatusText');
  if (playBtn) playBtn.textContent = '▶ Listen';
  if (resetText) {
    audioBlockIndex = 0;
    if (progress) progress.style.width = '0%';
    if (status) status.textContent = 'Listen to this essay • Hands-free neural narration';
  }
}

function speakNextBlock() {
  if (!audioPlaying || !('speechSynthesis' in window)) return;
  if (audioBlockIndex >= audioBlocks.length) {
    stopAudioNarration(true);
    showToast('Finished reading essay 🎧');
    return;
  }

  const block = audioBlocks[audioBlockIndex];
  clearSpeakingHighlight();
  block.classList.add('speaking-active');
  block.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const pct = Math.round(((audioBlockIndex + 1) / audioBlocks.length) * 100);
  document.getElementById('audioProgressFill').style.width = `${pct}%`;
  document.getElementById('audioStatusText').textContent = `Narrating section ${audioBlockIndex + 1} of ${audioBlocks.length} • ${audioRates[audioRateIdx]}x`;

  const utterance = new SpeechSynthesisUtterance(block.textContent.trim());
  utterance.rate = audioRates[audioRateIdx];
  utterance.onend = () => {
    if (!audioPlaying) return;
    audioBlockIndex += 1;
    speakNextBlock();
  };
  utterance.onerror = () => {
    stopAudioNarration(true);
  };
  window.speechSynthesis.speak(utterance);
}

function initAudioNarrator() {
  const playBtn = document.getElementById('audioPlayBtn');
  const stopBtn = document.getElementById('audioStopBtn');
  const speedBtn = document.getElementById('audioSpeedBtn');

  playBtn.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech narration is not supported in this browser.');
      return;
    }
    if (audioPlaying) {
      audioPlaying = false;
      window.speechSynthesis.cancel();
      playBtn.textContent = '▶ Resume';
      document.getElementById('audioStatusText').textContent = 'Narration paused';
      return;
    }

    audioBlocks = Array.from(document.querySelectorAll('#articleContent p, #articleContent h2, #articleContent blockquote, #articleContent li'))
      .filter((el) => el.textContent.trim().length > 0);
    if (!audioBlocks.length) return;

    audioPlaying = true;
    playBtn.textContent = '❚❚ Pause';
    window.speechSynthesis.cancel();
    speakNextBlock();
  });

  stopBtn.addEventListener('click', () => {
    stopAudioNarration(true);
  });

  speedBtn.addEventListener('click', () => {
    audioRateIdx = (audioRateIdx + 1) % audioRates.length;
    speedBtn.textContent = `${audioRates[audioRateIdx]}x`;
    if (audioPlaying) {
      window.speechSynthesis.cancel();
      speakNextBlock();
    }
  });

  window.addEventListener('beforeunload', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });
}

/* ===========================
   4. Web Audio Focus Ambient Synth
   =========================== */
function initAmbientSynth() {
  const btn = document.getElementById('ambientToggleBtn');
  const eq = document.getElementById('ambientEqBars');

  function startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      showToast('Web Audio API unavailable in this browser.');
      return;
    }
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 1.2);
    masterGain.connect(audioCtx.destination);

    // Warm procedural brown noise buffer
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 1.8;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.value = 0.45;
    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(masterGain);
    whiteNoise.start();

    // Soft fifth harmonic drone (110Hz + 165Hz)
    const osc1 = audioCtx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 110;
    const osc1Gain = audioCtx.createGain();
    osc1Gain.gain.value = 0.14;
    osc1.connect(osc1Gain);
    osc1Gain.connect(masterGain);
    osc1.start();

    const osc2 = audioCtx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 165;
    const osc2Gain = audioCtx.createGain();
    osc2Gain.gain.value = 0.07;
    osc2.connect(osc2Gain);
    osc2Gain.connect(masterGain);
    osc2.start();

    synthNodes = [whiteNoise, osc1, osc2];
    ambientActive = true;
    btn.classList.add('active');
    eq.classList.add('playing');
    showToast('Deep Work Ambient Synth ON 🎵');
  }

  function stopSynth() {
    ambientActive = false;
    btn.classList.remove('active');
    eq.classList.remove('playing');
    if (masterGain && audioCtx) {
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    }
    const nodesToStop = synthNodes;
    synthNodes = [];
    setTimeout(() => {
      nodesToStop.forEach((n) => {
        try { n.stop(); } catch {}
      });
    }, 380);
    showToast('Ambient Synth paused');
  }

  btn.addEventListener('click', () => {
    if (ambientActive) stopSynth();
    else startSynth();
  });
}

/* ===========================
   5. Reader Highlight Clipper
   =========================== */
function renderHighlightsList() {
  const list = document.getElementById('highlightsList');
  const count = document.getElementById('highlightsCount');
  count.textContent = savedHighlights.length;

  if (!savedHighlights.length) {
    list.innerHTML = '<p class="highlights-empty">Select any sentence in the essay to save a highlight or copy a formatted quote.</p>';
    return;
  }

  list.innerHTML = '';
  savedHighlights.slice(0, 8).forEach((item) => {
    const card = document.createElement('div');
    card.className = 'highlight-item';
    card.innerHTML = `
      “${item.text}”
      <span class="highlight-item-meta">${item.essayTitle.slice(0, 36)}…</span>
    `;
    list.appendChild(card);
  });
}

function initHighlightClipper() {
  const popover = document.getElementById('selectionPopover');
  const articleEl = document.getElementById('articleContent');
  let selectedText = '';

  function hidePopover() {
    popover.hidden = true;
  }

  document.addEventListener('mouseup', () => {
    setTimeout(() => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        hidePopover();
        return;
      }
      const text = sel.toString().trim();
      if (text.length < 12 || !articleEl.contains(sel.anchorNode)) {
        hidePopover();
        return;
      }
      selectedText = text.slice(0, 260);
      const rect = sel.getRangeAt(0).getBoundingClientRect();
      popover.hidden = false;
      popover.style.top = `${Math.max(12, window.scrollY + rect.top - 46)}px`;
      popover.style.left = `${Math.min(window.innerWidth - 210, Math.max(12, window.scrollX + rect.left + rect.width / 2 - 95))}px`;
    }, 10);
  });

  document.getElementById('saveHighlightBtn').addEventListener('click', () => {
    if (!selectedText) return;
    const essay = ESSAYS.find((e) => e.id === currentEssayId) || ESSAYS[0];
    savedHighlights.unshift({
      text: selectedText,
      essayId: essay.id,
      essayTitle: essay.title
    });
    savedHighlights = savedHighlights.slice(0, 20);
    safeSetItem('sc_highlights', JSON.stringify(savedHighlights));
    renderHighlightsList();
    hidePopover();
    window.getSelection()?.removeAllRanges();
    showToast('Highlight clipped to sidebar ✦');
  });

  document.getElementById('copyQuoteBtn').addEventListener('click', async () => {
    if (!selectedText) return;
    const essay = ESSAYS.find((e) => e.id === currentEssayId) || ESSAYS[0];
    const formatted = `“${selectedText}” — ${essay.title} (${window.location.href})`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast('Formatted quote copied!');
    } catch {
      showToast('Quote selected.');
    }
    hidePopover();
  });

  document.getElementById('clearHighlightsBtn').addEventListener('click', () => {
    savedHighlights = [];
    safeSetItem('sc_highlights', '[]');
    renderHighlightsList();
    showToast('Highlights cleared');
  });

  renderHighlightsList();
}

/* ===========================
   6. Autonomous Agent Loop Sandbox
   =========================== */
function clearAgentTimers() {
  agentTimers.forEach((t) => clearTimeout(t));
  agentTimers = [];
  agentRunning = false;
}

function setPipelineStage(activeStage, waitingHuman = false) {
  document.querySelectorAll('#agentPipelineStages .stage-node').forEach((node) => {
    const st = Number(node.dataset.stage);
    node.classList.remove('active', 'done', 'waiting-human');
    if (st < activeStage) {
      node.classList.add('done');
    } else if (st === activeStage) {
      node.classList.add(waitingHuman ? 'waiting-human' : 'active');
    }
  });
}

function renderScenarioIdle(scenario) {
  clearAgentTimers();
  setPipelineStage(-1, false);
  const term = document.getElementById('agentTerminalOutput');
  term.innerHTML = `
    <div class="term-line"><span class="term-tag observe">[READY]</span><span>Scenario loaded: <strong>${scenario.label}</strong></span></div>
    <div class="term-line"><span class="term-tag plan">[INFO]</span><span>Click “Run Agent Loop” to watch Observe → Plan → Act → Verify execute live.</span></div>
  `;

  const diffEl = document.getElementById('agentDiffView');
  diffEl.innerHTML = `<div class="diff-line ctx">// Patch diff will materialize at Stage 03 (Act &amp; Patch)</div>`;

  document.getElementById('gateQuestionText').textContent = 'Run the loop above to reach the architectural decision checkpoint.';
  const optA = document.getElementById('gateOptionA');
  const optB = document.getElementById('gateOptionB');
  optA.textContent = scenario.optionA.label;
  optB.textContent = scenario.optionB.label;
  optA.disabled = true;
  optB.disabled = true;
  optA.classList.remove('chosen');
  optB.classList.remove('chosen');
  document.getElementById('agentOutcomeCard').hidden = true;
  document.getElementById('runAgentBtn').disabled = false;
}

function runCurrentAgentScenario() {
  const scenario = AGENT_SCENARIOS.find((s) => s.id === currentScenarioId) || AGENT_SCENARIOS[0];
  renderScenarioIdle(scenario);
  agentRunning = true;
  const runBtn = document.getElementById('runAgentBtn');
  runBtn.disabled = true;

  const term = document.getElementById('agentTerminalOutput');
  term.innerHTML = '';

  scenario.logs.forEach((entry, idx) => {
    const timer = setTimeout(() => {
      const isGate = entry.stage === 4;
      setPipelineStage(entry.stage, isGate);

      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = `<span class="term-tag ${entry.cls}">[${entry.tag}]</span><span>${entry.text}</span>`;
      term.appendChild(line);
      term.scrollTop = term.scrollHeight;

      if (entry.stage === 2) {
        const diffEl = document.getElementById('agentDiffView');
        diffEl.innerHTML = scenario.diff
          .map((d) => `<div class="diff-line ${d.type}">${d.text}</div>`)
          .join('');
      }

      if (isGate) {
        agentRunning = false;
        runBtn.disabled = false;
        document.getElementById('gateQuestionText').textContent = scenario.gateQuestion;
        document.getElementById('gateOptionA').disabled = false;
        document.getElementById('gateOptionB').disabled = false;
      }
    }, idx * 720);
    agentTimers.push(timer);
  });
}

function initAgentSandbox() {
  const tabsEl = document.getElementById('scenarioTabs');
  const optA = document.getElementById('gateOptionA');
  const optB = document.getElementById('gateOptionB');
  const outcomeCard = document.getElementById('agentOutcomeCard');

  function renderTabs() {
    tabsEl.innerHTML = '';
    AGENT_SCENARIOS.forEach((sc) => {
      const btn = document.createElement('button');
      btn.className = `scenario-tab ${sc.id === currentScenarioId ? 'active' : ''}`;
      btn.textContent = sc.label;
      btn.addEventListener('click', () => {
        currentScenarioId = sc.id;
        renderTabs();
        renderScenarioIdle(sc);
      });
      tabsEl.appendChild(btn);
    });
  }

  function chooseGate(optionKey) {
    const sc = AGENT_SCENARIOS.find((s) => s.id === currentScenarioId) || AGENT_SCENARIOS[0];
    const picked = sc[optionKey];
    optA.classList.toggle('chosen', optionKey === 'optionA');
    optB.classList.toggle('chosen', optionKey === 'optionB');
    setPipelineStage(5, false);

    outcomeCard.hidden = false;
    outcomeCard.innerHTML = `
      <strong>Architectural Decision Logged: ${picked.label}</strong>
      <p style="margin-top:4px;color:var(--text-secondary);">${picked.summary}</p>
      <div class="outcome-metrics">
        ${picked.metrics.map((m) => `<span>${m}</span>`).join('')}
      </div>
    `;
    showToast('Human Judgment Gate resolved ✓');
  }

  optA.addEventListener('click', () => chooseGate('optionA'));
  optB.addEventListener('click', () => chooseGate('optionB'));
  document.getElementById('runAgentBtn').addEventListener('click', runCurrentAgentScenario);
  document.getElementById('resetAgentBtn').addEventListener('click', () => {
    const sc = AGENT_SCENARIOS.find((s) => s.id === currentScenarioId) || AGENT_SCENARIOS[0];
    renderScenarioIdle(sc);
  });

  renderTabs();
  renderScenarioIdle(AGENT_SCENARIOS[0]);
}

/* ===========================
   7. Concept Constellation / Knowledge Graph
   =========================== */
function initKnowledgeGraph() {
  const svg = document.getElementById('conceptGraphSvg');
  if (!svg) return;
  const ns = 'http://www.w3.org/2000/svg';

  function updateInspector(nodeId) {
    selectedGraphNodeId = nodeId;
    const node = GRAPH_NODES.find((n) => n.id === nodeId) || GRAPH_NODES[0];
    document.getElementById('graphDetailType').textContent = node.type;
    document.getElementById('graphDetailTitle').textContent = node.label;
    document.getElementById('graphDetailDesc').textContent = node.desc;

    const conns = GRAPH_EDGES
      .filter(([a, b]) => a === node.id || b === node.id)
      .map(([a, b]) => (a === node.id ? b : a))
      .map((id) => GRAPH_NODES.find((n) => n.id === id)?.label)
      .filter(Boolean);

    const listEl = document.getElementById('graphConnectionsList');
    listEl.innerHTML = conns.map((name) => `<li>${name}</li>`).join('');

    svg.querySelectorAll('.graph-node').forEach((g) => {
      g.classList.toggle('selected', g.dataset.nodeId === node.id);
    });
    svg.querySelectorAll('.graph-edge').forEach((line) => {
      const linked = line.dataset.source === node.id || line.dataset.target === node.id;
      line.classList.toggle('highlighted', linked);
    });
  }

  svg.innerHTML = '';

  GRAPH_EDGES.forEach(([srcId, tgtId]) => {
    const s = GRAPH_NODES.find((n) => n.id === srcId);
    const t = GRAPH_NODES.find((n) => n.id === tgtId);
    if (!s || !t) return;
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', s.x);
    line.setAttribute('y1', s.y);
    line.setAttribute('x2', t.x);
    line.setAttribute('y2', t.y);
    line.setAttribute('class', 'graph-edge');
    line.dataset.source = srcId;
    line.dataset.target = tgtId;
    svg.appendChild(line);
  });

  GRAPH_NODES.forEach((node) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'graph-node');
    g.dataset.nodeId = node.id;

    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', node.x);
    circle.setAttribute('cy', node.y);
    circle.setAttribute('r', node.r);
    circle.setAttribute('fill', node.type === 'Essay' ? 'var(--accent-primary)' : 'var(--bg-elevated)');
    circle.setAttribute('stroke', node.type === 'Essay' ? 'var(--accent-secondary)' : 'var(--accent-emerald)');
    circle.setAttribute('stroke-width', '2.5');

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', node.x);
    text.setAttribute('y', node.y + node.r + 16);
    text.setAttribute('text-anchor', 'middle');
    text.textContent = node.label;

    g.appendChild(circle);
    g.appendChild(text);

    g.addEventListener('mouseenter', () => updateInspector(node.id));
    g.addEventListener('click', () => {
      updateInspector(node.id);
      if (node.type === 'Essay') {
        renderArticle(node.essayId, true);
        renderEssaysGrid();
      }
    });

    svg.appendChild(g);
  });

  document.getElementById('graphReadBtn').addEventListener('click', () => {
    const node = GRAPH_NODES.find((n) => n.id === selectedGraphNodeId) || GRAPH_NODES[0];
    renderArticle(node.essayId, true);
    renderEssaysGrid();
  });

  updateInspector(GRAPH_NODES[0].id);
}

/* ===========================
   8. Core Article, Archive & Simulator Rendering
   =========================== */
function renderArticle(essayId, scrollToTop = false) {
  const essay = ESSAYS.find((e) => e.id === essayId) || ESSAYS[0];
  currentEssayId = essay.id;
  stopAudioNarration(true);

  document.getElementById('heroCategory').textContent = essay.category;
  document.getElementById('heroDate').textContent = essay.date;
  document.getElementById('heroReadTime').textContent = essay.readTime;
  document.getElementById('heroTitle').textContent = essay.title;
  document.getElementById('heroSubtitle').textContent = essay.subtitle;
  document.getElementById('sidebarTakeaway').textContent = essay.takeaway;

  const totalClaps = clapCounts[essay.id] ?? essay.claps;
  document.getElementById('clapCount').textContent = totalClaps;

  const bookmarkBtn = document.getElementById('bookmarkBtn');
  const bookmarkLabel = document.getElementById('bookmarkLabel');
  if (bookmarkedIds.has(essay.id)) {
    bookmarkBtn.classList.add('active');
    bookmarkLabel.textContent = '★ Bookmarked';
  } else {
    bookmarkBtn.classList.remove('active');
    bookmarkLabel.textContent = 'Bookmark';
  }

  const contentEl = document.getElementById('articleContent');
  contentEl.innerHTML = essay.content;

  // Build Table of Contents
  const tocEl = document.getElementById('tocList');
  tocEl.innerHTML = '';
  const headings = contentEl.querySelectorAll('h2');
  headings.forEach((h2, idx) => {
    const link = document.createElement('a');
    link.href = `#${h2.id}`;
    link.className = `toc-link ${idx === 0 ? 'active' : ''}`;
    link.textContent = h2.textContent;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      tocEl.querySelectorAll('.toc-link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      h2.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    tocEl.appendChild(link);
  });

  // Render Sidebar Mini Post List
  const sidebarList = document.getElementById('sidebarPostList');
  sidebarList.innerHTML = '';
  ESSAYS.forEach((item) => {
    const btn = document.createElement('button');
    btn.className = `mini-post-btn ${item.id === currentEssayId ? 'current' : ''}`;
    btn.innerHTML = `
      <span class="mini-post-cat">${item.category}</span>
      <span class="mini-post-title">${item.title}</span>
    `;
    btn.addEventListener('click', () => {
      renderArticle(item.id, true);
      renderEssaysGrid();
    });
    sidebarList.appendChild(btn);
  });

  history.replaceState(null, '', `#${essay.id}`);

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderEssaysGrid() {
  const grid = document.getElementById('essaysGrid');
  grid.innerHTML = '';
  const badge = document.getElementById('essayCountBadge');
  if (badge) badge.textContent = String(ESSAYS.length);

  const q = archiveQuery.toLowerCase();
  const filtered = ESSAYS.filter((e) => {
    const catMatch = activeCategory === 'all' || e.category === activeCategory;
    if (!catMatch) return false;
    if (!q) return true;
    const text = `${e.title} ${e.subtitle} ${e.category} ${stripHTML(e.content)}`.toLowerCase();
    return text.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="sidebar-card" style="grid-column:1/-1;"><p>No essays match “${archiveQuery}”. Try clearing the search filter.</p></div>`;
    return;
  }

  filtered.forEach((essay) => {
    const card = document.createElement('article');
    card.className = `essay-card ${essay.id === currentEssayId ? 'selected' : ''}`;
    card.innerHTML = `
      <div>
        <span class="category-pill">${essay.category}</span>
        <h3>${essay.title}</h3>
        <p>${essay.subtitle}</p>
      </div>
      <div class="essay-card-footer">
        <span>${essay.date} • ${essay.readTime}</span>
        <span class="read-cta">${essay.id === currentEssayId ? 'Reading Now ✓' : 'Read Essay →'}</span>
      </div>
    `;
    card.addEventListener('click', () => {
      renderArticle(essay.id, true);
      renderEssaysGrid();
    });
    grid.appendChild(card);
  });
}

function renderSimulator() {
  const matrix = document.getElementById('taskMatrix');
  matrix.innerHTML = '';

  let totalHours = 0;
  let totalFocus = 0;

  SIMULATOR_TASKS.forEach((task) => {
    if (task.enabled) {
      totalHours += task.hoursSaved;
      totalFocus += task.focusBoost;
    }

    const item = document.createElement('div');
    item.className = `task-item ${task.enabled ? 'active' : ''}`;
    item.innerHTML = `
      <div>
        <div class="task-top">
          <span class="task-title">${task.title}</span>
          <span class="task-badge ${task.badgeClass}">${task.badge}</span>
        </div>
        <p class="task-desc">${task.desc}</p>
      </div>
      <div class="task-footer">
        <span>Est. Leverage: <strong>+${task.hoursSaved.toFixed(1)}h / wk</strong></span>
        <span>${task.enabled ? '✅ Delegated to Agent Loop' : '⭕ Click to Include'}</span>
      </div>
    `;
    item.addEventListener('click', () => {
      task.enabled = !task.enabled;
      renderSimulator();
    });
    matrix.appendChild(item);
  });

  const annualTeamHours = Math.round(totalHours * teamSize * 50);
  document.getElementById('hoursSavedVal').textContent = `${totalHours.toFixed(1)}h`;
  document.getElementById('deepWorkGainVal').textContent = `+${totalFocus}%`;
  document.getElementById('annualHoursVal').textContent = `${annualTeamHours.toLocaleString()}h`;
  document.getElementById('teamSizeLabel').textContent = `${teamSize} ${teamSize === 1 ? 'engineer' : 'engineers'}`;

  const agentPct = Math.min(55, Math.round((totalHours / 40) * 100));
  const deepPct = Math.min(60, 22 + Math.round(totalFocus * 0.65));
  const manualPct = Math.max(10, 100 - agentPct - deepPct);
  document.getElementById('allocManual').style.width = `${manualPct}%`;
  document.getElementById('allocAgent').style.width = `${agentPct}%`;
  document.getElementById('allocDeep').style.width = `${deepPct}%`;
}

/* ===========================
   9. Universal Command Palette (Cmd+K / /)
   =========================== */
function initCommandPalette() {
  const backdrop = document.getElementById('cmdPaletteBackdrop');
  const input = document.getElementById('cmdSearchInput');
  const resultsEl = document.getElementById('cmdResultsList');
  const triggerBtn = document.getElementById('cmdTriggerBtn');

  let activeIdx = 0;
  let currentItems = [];

  function buildActions(query) {
    const q = query.trim().toLowerCase();
    const items = [];

    ESSAYS.forEach((essay) => {
      const bodyText = stripHTML(essay.content);
      const hay = `${essay.title} ${essay.subtitle} ${essay.category} ${bodyText}`.toLowerCase();
      if (!q || hay.includes(q)) {
        let sub = `${essay.category} • ${essay.readTime}`;
        if (q) {
          const matchAt = bodyText.toLowerCase().indexOf(q);
          if (matchAt >= 0) {
            const start = Math.max(0, matchAt - 28);
            sub = `…${bodyText.slice(start, start + 76)}…`;
          }
        }
        items.push({
          title: essay.title,
          sub,
          tag: 'Essay',
          run: () => {
            renderArticle(essay.id, true);
            renderEssaysGrid();
          }
        });
      }
    });

    const utilities = [
      {
        title: 'Run Autonomous Agent Loop Sandbox',
        sub: 'Jump to the live Observe → Plan → Act → Verify incident simulator',
        tag: 'Lab',
        run: () => document.getElementById('agentLabSection').scrollIntoView({ behavior: 'smooth' })
      },
      {
        title: 'Open Delegate vs. Own ROI Simulator',
        sub: 'Forecast engineering capacity reclaimed per week and per year',
        tag: 'Tool',
        run: () => document.getElementById('simulatorSection').scrollIntoView({ behavior: 'smooth' })
      },
      {
        title: 'Explore Concept Constellation Map',
        sub: 'Inspect mental models connecting the 5 Signal & Craft essays',
        tag: 'Graph',
        run: () => document.getElementById('knowledgeGraphSection').scrollIntoView({ behavior: 'smooth' })
      },
      {
        title: 'Listen / Pause Neural Audio Narration',
        sub: 'Hands-free speech synthesis for the active essay',
        tag: 'Audio',
        run: () => document.getElementById('audioPlayBtn').click()
      },
      {
        title: 'Toggle Deep Work Ambient Soundscape',
        sub: 'Procedural Web Audio brown noise & soft harmonic drone',
        tag: 'Synth',
        run: () => document.getElementById('ambientToggleBtn').click()
      },
      {
        title: 'Toggle Zen Reading Mode',
        sub: 'Hide sidebars and studio labs for pure distraction-free reading',
        tag: 'Focus',
        run: () => document.getElementById('zenModeBtn').click()
      },
      {
        title: 'Surprise Me: Open a Random Essay',
        sub: 'Pick a different essay from the Signal & Craft archive',
        tag: 'Random',
        run: () => {
          const pool = ESSAYS.filter((e) => e.id !== currentEssayId);
          const pick = pool[Math.floor(Math.random() * pool.length)] || ESSAYS[0];
          renderArticle(pick.id, true);
          renderEssaysGrid();
        }
      }
    ];

    THEMES.forEach((t) => {
      utilities.push({
        title: `Switch Theme → ${t.label}`,
        sub: `Apply the ${t.label} palette across Signal & Craft`,
        tag: 'Theme',
        run: () => applyTheme(t.id, true)
      });
    });

    utilities.forEach((u) => {
      const hay = `${u.title} ${u.sub} ${u.tag}`.toLowerCase();
      if (!q || hay.includes(q)) items.push(u);
    });

    return items.slice(0, 12);
  }

  function renderResults() {
    currentItems = buildActions(input.value);
    if (activeIdx >= currentItems.length) activeIdx = 0;

    if (!currentItems.length) {
      resultsEl.innerHTML = '<div class="cmd-item"><div><span class="cmd-item-title">No matching essays or commands</span></div></div>';
      return;
    }

    resultsEl.innerHTML = '';
    currentItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.className = `cmd-item ${idx === activeIdx ? 'selected' : ''}`;
      btn.innerHTML = `
        <div>
          <span class="cmd-item-title">${item.title}</span>
          <span class="cmd-item-sub">${item.sub}</span>
        </div>
        <span class="cmd-item-tag">${item.tag}</span>
      `;
      btn.addEventListener('click', () => {
        closePalette();
        item.run();
      });
      resultsEl.appendChild(btn);
    });
  }

  function openPalette() {
    backdrop.hidden = false;
    input.value = '';
    activeIdx = 0;
    renderResults();
    setTimeout(() => input.focus(), 10);
  }

  function closePalette() {
    backdrop.hidden = true;
  }

  triggerBtn.addEventListener('click', openPalette);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePalette();
  });

  input.addEventListener('input', () => {
    activeIdx = 0;
    renderResults();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % Math.max(1, currentItems.length);
      renderResults();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + Math.max(1, currentItems.length)) % Math.max(1, currentItems.length);
      renderResults();
    } else if (e.key === 'Enter' && currentItems[activeIdx]) {
      e.preventDefault();
      const chosen = currentItems[activeIdx];
      closePalette();
      chosen.run();
    } else if (e.key === 'Escape') {
      closePalette();
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) openPalette();
      else closePalette();
    } else if (!typing && e.key === '/') {
      e.preventDefault();
      openPalette();
    } else if (e.key === 'Escape') {
      if (!backdrop.hidden) {
        closePalette();
      } else if (document.body.classList.contains('zen-mode')) {
        document.body.classList.remove('zen-mode');
        document.getElementById('zenModeBtn').classList.remove('active');
        showToast('Studio layout restored');
      }
    }
  });
}

/* ===========================
   10. General Events & Boot
   =========================== */
function initEvents() {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    document.getElementById('readingProgress').style.width = `${progress}%`;

    const headings = document.querySelectorAll('#articleContent h2');
    const tocLinks = document.querySelectorAll('.toc-link');
    let activeIdx = 0;
    headings.forEach((h2, idx) => {
      if (h2.getBoundingClientRect().top <= 140) {
        activeIdx = idx;
      }
    });
    tocLinks.forEach((link, idx) => {
      link.classList.toggle('active', idx === activeIdx);
    });
  });

  const brandLink = document.getElementById('brandHomeLink');
  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.nav-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.view === 'featured');
      });
      renderArticle(ESSAYS[0].id, true);
      renderEssaysGrid();
    });
  }

  document.getElementById('sharePageBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Article link copied to clipboard!');
    } catch {
      showToast('Link ready in address bar!');
    }
  });

  document.getElementById('applaudBtn').addEventListener('click', () => {
    const essay = ESSAYS.find((e) => e.id === currentEssayId);
    const current = clapCounts[currentEssayId] ?? essay.claps;
    clapCounts[currentEssayId] = current + 1;
    safeSetItem('sc_claps', JSON.stringify(clapCounts));
    document.getElementById('clapCount').textContent = clapCounts[currentEssayId];
    document.getElementById('applaudBtn').classList.add('active');
    showToast('Thanks for applauding this essay! 👏');
  });

  document.getElementById('bookmarkBtn').addEventListener('click', () => {
    if (bookmarkedIds.has(currentEssayId)) {
      bookmarkedIds.delete(currentEssayId);
      showToast('Removed from bookmarks');
    } else {
      bookmarkedIds.add(currentEssayId);
      showToast('Saved to your reading bookmarks ★');
    }
    safeSetItem('sc_bookmarks', JSON.stringify([...bookmarkedIds]));
    renderArticle(currentEssayId, false);
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCategory = chip.dataset.category;
      renderEssaysGrid();
    });
  });

  document.getElementById('archiveSearchInput').addEventListener('input', (e) => {
    archiveQuery = e.target.value;
    renderEssaysGrid();
  });

  document.getElementById('teamSizeSlider').addEventListener('input', (e) => {
    teamSize = Number(e.target.value) || 1;
    renderSimulator();
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (document.body.classList.contains('zen-mode')) {
        document.body.classList.remove('zen-mode');
        document.getElementById('zenModeBtn').classList.remove('active');
      }
      const view = btn.dataset.view;
      if (view === 'featured') {
        renderArticle(ESSAYS[0].id, true);
        renderEssaysGrid();
      } else if (view === 'agent-lab') {
        document.getElementById('agentLabSection').scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'interactive') {
        document.getElementById('simulatorSection').scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'knowledge-graph') {
        document.getElementById('knowledgeGraphSection').scrollIntoView({ behavior: 'smooth' });
      } else if (view === 'all-posts') {
        document.getElementById('allPostsSection').scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initApp() {
  const hashId = window.location.hash.replace('#', '');
  const initialEssay = ESSAYS.find((e) => e.id === hashId) ? hashId : ESSAYS[0].id;
  initHeroCanvas();
  initThemeAndTypography();
  initAudioNarrator();
  initAmbientSynth();
  renderArticle(initialEssay, false);
  initHighlightClipper();
  initAgentSandbox();
  renderSimulator();
  initKnowledgeGraph();
  renderEssaysGrid();
  initCommandPalette();
  initEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
