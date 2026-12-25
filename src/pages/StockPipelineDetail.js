import React from 'react';
import {
  ProjectPage,
  Block,
  Stats,
  Rows,
  List,
  Gallery,
  Video,
} from '../components/Project';
import { ExternalLink } from '../components/Layout';

const LIVE     = 'https://stock-dashboard-qh6l.onrender.com';
const GITHUB   = 'https://github.com/ahmadmohsin04/realtime-stock-pipeline';
const YOUTUBE  = 'https://www.youtube.com/watch?v=HT6rHe7N0Zs';
const YT_EMBED = 'https://www.youtube.com/embed/HT6rHe7N0Zs';
const LINKEDIN = 'https://www.linkedin.com/posts/activity-7496617691005460480-NBAG';

const stats = [
  { value: '4',    label: 'Tickers polled live' },
  { value: '60s',  label: 'Ingestion cycle' },
  { value: '2',    label: 'Storage layers' },
  { value: 'CI',   label: 'On every push' },
];

const pipeline = [
  {
    stage: 'Source',
    title: 'yfinance API',
    tech: 'yfinance',
    desc: 'Live price data for AAPL, MSFT, GOOGL and TSLA — pulled from a real external market feed, not a static dataset.',
  },
  {
    stage: 'Ingestion',
    title: 'Scheduled polling loop',
    tech: 'APScheduler + Pydantic',
    desc: 'Runs unattended every 60 seconds. Every incoming record is validated by pydantic before it gets anywhere near storage — malformed data is rejected at the door.',
  },
  {
    stage: 'Raw storage',
    title: 'price_records',
    tech: 'SQLite + SQLAlchemy',
    desc: 'An untouched historical record. A unique constraint on (ticker, timestamp) makes duplicate writes structurally impossible rather than something to remember to check for.',
  },
  {
    stage: 'Processing',
    title: 'Derived metrics',
    tech: 'pandas',
    desc: 'Rolling calculations over the raw history — 5- and 20-period simple moving averages, 5-period momentum percentage, and rolling volatility.',
  },
  {
    stage: 'Derived storage',
    title: 'processed_metrics',
    tech: 'Separate table',
    desc: 'Calculated numbers live apart from raw history, so the whole metric set can be safely recomputed at any time without ever touching the source of truth.',
  },
  {
    stage: 'Serving',
    title: 'Live dashboard',
    tech: 'Streamlit + Plotly',
    desc: 'Auto-refreshing every 30 seconds — ticker selector, summary metric cards, and an interactive price chart with moving averages overlaid.',
  },
];

const features = [
  {
    term: 'Unattended ingestion',
    desc: 'APScheduler polls four tickers every 60 seconds and keeps running without supervision — a pipeline, not a one-off script.',
  },
  {
    term: 'Validation at the door',
    desc: 'Pydantic models reject malformed or invalid price records before they can reach the database and poison downstream metrics.',
  },
  {
    term: 'Database-level dedup',
    desc: 'A unique constraint on (ticker, timestamp) means repeated polls during closed market hours can never create duplicate rows.',
  },
  {
    term: 'Trading metrics',
    desc: 'pandas rolling windows compute SMA(5), SMA(20), 5-period momentum and volatility — with edge cases for insufficient history handled.',
  },
  {
    term: 'Fully containerized',
    desc: 'Docker and Docker Compose wrap the whole stack, and it runs live on the public internet — not a local notebook demo.',
  },
  {
    term: 'Tested and CI-backed',
    desc: 'pytest covers the calculation and validation logic, running automatically on every push through GitHub Actions.',
  },
];

const screens = [
  {
    img: '/images/stock-pipeline/dashboard.png',
    label: 'Dashboard',
    title: 'Live summary view',
    desc: 'Ticker selector, four summary metric cards, and the price chart with moving averages — auto-refreshing off the live pipeline.',
  },
  {
    img: '/images/stock-pipeline/chart-data.png',
    label: 'Raw Data',
    title: 'Chart and underlying records',
    desc: 'The Plotly chart expanded alongside the raw stored rows — close price, SMA(5) and SMA(20) straight out of the metrics table.',
  },
];

const decisions = [
  {
    term: 'SQLite over PostgreSQL',
    desc: 'Zero setup overhead, and it comfortably handles the write volume of a handful of tickers polled once a minute. SQLAlchemy is used as an abstraction layer rather than raw SQLite-specific queries — migrating to PostgreSQL later means changing a connection string, not rewriting models or queries.',
  },
  {
    term: 'A unique constraint over app-level dedup',
    desc: 'Enforcing uniqueness at the database layer makes duplicate writes structurally impossible instead of relying on every write path remembering to check. The database rejects the insert; the application catches that specific error and logs it as a harmless skip.',
  },
  {
    term: 'Raw and processed data in separate tables',
    desc: 'It keeps the pipeline stages honestly separated — ingestion never has to know how metrics are calculated, and processing can be re-run at any time without corrupting historical price data. A pattern borrowed from real production pipelines.',
  },
  {
    term: 'Scheduler in-process with the dashboard',
    desc: "Render's free tier gives separate services isolated, ephemeral filesystems — no shared storage. Running the scheduler as a background thread inside the Streamlit process lets ingestion and serving share one SQLite file: a deliberate tradeoff for a single-instance free deployment, documented in the repo rather than left as a silent workaround.",
  },
];

const challenges = [
  {
    term: 'A third-party API changed its response format mid-project.',
    desc:
      "yfinance's pinned version stopped working entirely partway through development because Yahoo Finance updated its backend. Fixed by upgrading and switching from an exact version pin to a minimum-version constraint — this one dependency needs to track upstream more loosely than the rest of the stack.",
  },
  {
    term: 'Log messages were vanishing with no errors at all.',
    desc:
      'Logs from imported modules were silently disappearing because handlers had been attached to the wrong logger instance. Fixed by configuring the root logger directly so every module propagates correctly.',
  },
  {
    term: 'A three-layer dependency conflict inside Docker.',
    desc:
      'A missing system library (libgomp1) caused a bare segmentation fault with no Python traceback. Fixing that exposed an incompatible pyarrow build, and fixing that exposed an ABI mismatch with an auto-installed numpy 2.x. Resolved by explicitly pinning all three to mutually compatible versions — not pinning one and hoping.',
  },
  {
    term: 'An architecture constraint that only appeared in production.',
    desc:
      "Splitting the scheduler and dashboard into separate services worked flawlessly locally via a shared Docker volume, then broke immediately on Render because free-tier services don't share disk. Required redesigning the deployment into a single process — a decision that was invisible until it was actually hosted.",
  },
  {
    term: 'Silent data duplication during closed market hours.',
    desc:
      'A live API returns the same "last traded" value repeatedly when markets are closed, so the pipeline had to distinguish "no new data yet" from "a real new data point" — solved with the database-level uniqueness constraint.',
  },
];

const stack = [
  { group: 'Core',      items: ['Python 3.11', 'pandas', 'Pydantic'] },
  { group: 'Pipeline',  items: ['APScheduler', 'yfinance'] },
  { group: 'Storage',   items: ['SQLite', 'SQLAlchemy'] },
  { group: 'Interface', items: ['Streamlit', 'Plotly'] },
  { group: 'Ops',       items: ['Docker', 'Docker Compose', 'GitHub Actions', 'pytest', 'Render'] },
];

const nextSteps = [
  'Migrate to PostgreSQL with a managed database add-on for a fully persistent, always-on deployment',
  'Add configurable alerting — a webhook notification when a price threshold is crossed',
  'Layer a lightweight forecasting model on top of the stored historical data',
  'Move to an always-on instance with a separate worker to remove the free-tier traffic limitation',
];

const StockPipelineDetail = () => (
  <ProjectPage
    kind="Data engineering"
    title="Real-Time Stock Pipeline"
    summary="A live-updating dashboard that ingests real-time stock prices through an automated pipeline, computes trading metrics, and visualizes trends. Built, tested, containerized and deployed end to end."
    links={[
      { label: 'Live dashboard', href: LIVE },
      { label: 'Source', href: GITHUB },
      { label: 'LinkedIn post', href: LINKEDIN },
    ]}
    meta="Hosted on a free tier: the app spins down after 15 minutes of inactivity, so the first visit takes 30–60 seconds to wake up."
  >
    <Block label="At a glance">
      <Stats items={stats} />
    </Block>

    <Block label="The problem" title="Raw feeds don't turn themselves into insight">
      <p>
        APIs, streams and scrapers are noisy, arrive continuously, and don&rsquo;t organise
        themselves into anything usable. Doing that reliably takes more than a one-off script: it
        needs a pipeline that runs unattended, handles failure gracefully, stores data in a
        queryable form, and surfaces something meaningful from it. This project solves that end to
        end for live stock price data, and ships as a real, working product rather than a local
        notebook demo.
      </p>
    </Block>

    <Block label="Screens">
      <Gallery screens={screens} />
    </Block>

    <Block label="Architecture" title="Six stages, cleanly separated">
      <p>Every stage owns one responsibility and hands off to the next.</p>
      <Rows
        items={pipeline.map((p) => ({
          term: p.stage,
          note: p.tech,
          desc: <><p><strong>{p.title}</strong></p><p>{p.desc}</p></>,
        }))}
      />
    </Block>

    <Block label="What it does">
      <Rows items={features} />
    </Block>

    <Block label="Walkthrough">
      <Video src={YT_EMBED} title="Real-Time Stock Pipeline walkthrough" />
      <p><ExternalLink href={YOUTUBE}>Watch on YouTube</ExternalLink></p>
    </Block>

    <Block label="Decisions" title="Why it's built this way">
      <Rows items={decisions} />
    </Block>

    <Block label="Challenges" title="Problems that only show up in a real build">
      <Rows items={challenges} />
    </Block>

    <Block label="Stack">
      <Rows items={stack.map((s) => ({ term: s.group, desc: s.items.join(', ') }))} />
    </Block>

    <Block label="Testing">
      <p>
        Unit tests cover the two areas most worth trusting: the pure calculation logic (moving
        averages, momentum and volatility, including insufficient-history edge cases) and the
        validation layer correctly rejecting malformed price records. They run automatically on
        every push via GitHub Actions, with a passing badge on the repo.
      </p>
    </Block>

    <Block label="Next">
      <List items={nextSteps} />
      <p><ExternalLink href={LIVE}>Open the live dashboard</ExternalLink></p>
    </Block>
  </ProjectPage>
);

export default StockPipelineDetail;
