import React from 'react';
import {
  ProjectPage,
  Block,
  Stats,
  Rows,
  List,
  Figure,
  Gallery,
  Video,
} from '../components/Project';
import { ExternalLink } from '../components/Layout';

const LIVE     = 'https://codebase-cartographer-mohsin.vercel.app';
const GITHUB   = 'https://github.com/ahmadmohsin04/codebase_cartographer';
const LINKEDIN = 'https://www.linkedin.com/posts/ahmad-mohsin01_softwareengineering-typescript-nextjs-ugcPost-7496619214674526208-92_T/';
const YOUTUBE  = 'https://youtu.be/4kfdFSao31Q';
const YT_EMBED = 'https://www.youtube.com/embed/4kfdFSao31Q';

const stats = [
  { value: '8',     label: 'Languages supported' },
  { value: '1,069', label: 'Files in one map' },
  { value: '2.9s',  label: '400-file map, live' },
  { value: '1',     label: 'API request per repo' },
];

const pillars = [
  {
    term: 'Dependency graph',
    desc: 'Every source file is a node, every internal import an edge. Entry points are marked and heavily-depended-upon files stand out on sight. Pan, zoom, minimap, fit-to-view.',
  },
  {
    term: 'Guided tour',
    desc: 'A breadth-first walkthrough starting at the entry points and moving outward, up to 20 narrated stops — so you meet the architecture in a sensible reading order, not alphabetically.',
  },
  {
    term: 'Plain-English narration',
    desc: 'A summary of what the project is and where to start, plus a one-to-three sentence explanation of any file — streamed token-by-token, generated on demand rather than up front.',
  },
];

const screens = [
  { img: '/images/cartographer/landing.webp',     label: 'Landing',    title: 'Paste a URL, or pick an example',       desc: 'One input. No sign-in, no install, no clone.' },
  { img: '/images/cartographer/loading.webp',     label: 'Build',      title: 'Real streamed progress',                 desc: 'The loading screen reports what the server is actually doing — not a plausible animation on a timer.' },
  { img: '/images/cartographer/clustered.webp',   label: 'Clustering', title: "TanStack Query's 1,069 files",           desc: 'Rendered as 47 expandable folders plus 13 loose files. Legible at 0.76 zoom.' },
  { img: '/images/cartographer/overview.webp',    label: 'Narration',  title: 'What is this project?',                  desc: 'An AI-generated summary of what the codebase is, how it is organised, and where to start reading.' },
  { img: '/images/cartographer/search.webp',      label: 'Search',     title: 'Find anything, anywhere',                desc: 'Folders containing a match open automatically and the canvas pans to each hit. Enter and Shift+Enter step through.' },
  { img: '/images/cartographer/file-panel.webp',  label: 'File',       title: 'Per-file explanation',                   desc: 'Imports, imported-by, size, and a streamed plain-English account of what the file does and why it exists.' },
  { img: '/images/cartographer/isolate.webp',     label: 'Isolate',    title: 'One file, full closure',                 desc: "Dim everything except a file's complete transitive dependency closure — in both directions." },
  { img: '/images/cartographer/guided-tour.webp', label: 'Tour',       title: 'Guided tour, step 1',                    desc: 'Starts at the entry point, keyboard navigable, every stop narrated in context.' },
  { img: '/images/cartographer/heat.webp',        label: 'Heat',       title: 'Colour by connections',                  desc: 'Recolour the graph by fan-in to surface the hubs everything else depends on.' },
  { img: '/images/cartographer/expand-all.webp',  label: 'Expanded',   title: 'Every file at once',                     desc: 'When you want the whole picture rather than the readable one.' },
];

const languages = [
  { lang: 'JavaScript / TypeScript', form: 'import x from "./y"',        how: 'File path, with extension and /index probing, plus @/ aliases' },
  { lang: 'Python',                  form: 'from .models import X',      how: 'Module index across flat and src/ layouts; leading dots climb packages' },
  { lang: 'Java / Kotlin',           form: 'import com.example.Foo;',    how: "Index of fully-qualified names built from each file's own package declaration" },
  { lang: 'Go',                      form: 'import "mod/pkg/x"',         how: 'Module path read from go.mod, then the package directory' },
  { lang: 'C / C++',                 form: '#include "foo.h"',           how: 'Relative to the including file, then standard include roots' },
];

const langShots = [
  { img: '/images/cartographer/lang-java.webp',   title: 'Java',   desc: 'Spring PetClinic' },
  { img: '/images/cartographer/lang-python.webp', title: 'Python', desc: 'Flask' },
  { img: '/images/cartographer/lang-go.webp',     title: 'Go',     desc: 'fzf' },
  { img: '/images/cartographer/lang-c.webp',      title: 'C',      desc: 'jq — C, Python and JS in one repo' },
];

const deepDives = [
  {
    title: 'One API request instead of four hundred',
    body: [
      'The obvious way to fetch file contents is the GitHub Contents API — one request per file. At 400 files that exhausts an unauthenticated 60-requests-per-hour budget on the very first repository anyone tries.',
      'Instead the app downloads the repository tarball — a single request regardless of file count — streams it through gunzip and a purpose-written streaming tar reader, and keeps only the files it selected, discarding the rest without ever allocating them. The per-file Contents API stays on as an automatic fallback.',
    ],
    metric: { from: '400 requests', to: '1' },
  },
  {
    title: 'Multi-language support is a resolution problem, not a parsing problem',
    body: [
      'The first version claimed a "pluggable parser layer". That turned out to be only half true — and the easy half. Extracting import strings from any language is close to a regex.',
      'The hard half is resolution. ./utils is a file path. com.example.Foo is a class name. github.com/user/repo/pkg/x is a directory relative to a module root declared in a completely different file. The original design had resolution hardcoded for JavaScript, so a Java repository could never have worked no matter what parser fed it.',
      "The fix was to make each language own both halves — extraction and resolution, plus its own entry-point conventions and directory-layout priorities. Java builds an index of fully-qualified class names from each file's own package declaration rather than inferring it from the folder, which is exactly what makes Gradle and Maven layouts work.",
    ],
    metric: null,
  },
  {
    title: 'A 400-node graph is an image, not a map',
    body: [
      "Rendering every file worked, and it looked impressive in a screenshot. It wasn't usable: TanStack Query's 400-file slice fit the screen only at 0.245 zoom — you could see the shape and read nothing.",
      'Clustering files into collapsible folders turned it from a picture into a tool, and solved two language-specific problems at the same time. A Go import names a package, not a file, so at file level every import fanned out to every file in that directory — fzf drew 413 edges, clustered it draws 88. And Java\'s deep package chains collapsed from a column of identically-truncated labels into one node.',
      'It also let the analysis ceiling rise from 400 files to 1,500, because that cap was always about visual load rather than fetch cost.',
    ],
    metric: { from: '0.245 zoom · 400 files', to: '0.76 zoom · 1,069 files' },
  },
  {
    title: 'Honest loading states',
    body: [
      '/api/map speaks two protocols. A plain POST returns a single JSON body. When the client sends Accept: application/x-ndjson, the same pipeline streams progress events first — resolving, reading the tree, downloading n of m files, parsing, laying out.',
      'The loading screen reports what the server is actually doing rather than animating a plausible-looking sequence on a timer.',
    ],
    metric: null,
  },
  {
    title: 'The graph renders before any LLM call',
    body: [
      'Narration is layered on afterwards: the repo overview streams once per snapshot, per-file explanations stream on click. That keeps the first paint fast and bounds AI cost to what the user actually looks at, rather than narrating hundreds of files nobody will open.',
    ],
    metric: { from: '~7s first narration', to: '0.5s cached' },
  },
];

const perf = [
  { repo: 'TanStack/query',                   lang: 'TypeScript',  files: '1,069', imports: '1,372', note: '47 folders + 13 loose files' },
  { repo: 'expressjs/express',                lang: 'JavaScript',  files: '141',   imports: '57',    note: '' },
  { repo: 'pallets/flask',                    lang: 'Python',      files: '83',    imports: '184',   note: '' },
  { repo: 'junegunn/fzf',                     lang: 'Go',          files: '83',    imports: '88',    note: '413 edges before clustering' },
  { repo: 'jqlang/jq',                        lang: 'C (mixed)',   files: '55',    imports: '114',   note: 'C, Python and JS in one repo' },
  { repo: 'spring-projects/spring-petclinic', lang: 'Java',        files: '49',    imports: '24',    note: '' },
  { repo: 'pmndrs/zustand',                   lang: 'TypeScript',  files: '47',    imports: '34',    note: '' },
];

const featureGroups = [
  {
    title: 'Graph',
    items: [
      'Pan, zoom, minimap, fit-to-view',
      'Files cluster into folders that expand on click; folder edges aggregate, with stroke weight showing how many real imports they carry',
      'Single-child directory chains collapse into one node',
      'Colour by directory, or by fan-in heat to surface hubs',
      'Entry points detected from package.json and language conventions — main, __main__.py, func main, int main()',
    ],
  },
  {
    title: 'Navigation',
    items: [
      'Search with / to focus; Enter and Shift+Enter step through matches',
      'Subtree isolation — a file\'s full transitive closure, both directions',
      'Guided tour, breadth-first from entry points, keyboard navigable',
      'Shareable URLs pinned to a branch, tag or commit',
    ],
  },
  {
    title: 'Narration',
    items: [
      'Repo overview and per-file explanations, streamed token-by-token',
      'Lazy — the graph renders before any LLM call is made',
      'Cached by owner/repo@sha, so a repeat view is instant',
    ],
  },
  {
    title: 'Resilience',
    items: [
      'Real streamed progress during the build',
      'Typed error states — invalid URL, repo not found, no supported source files, rate limited with a reset estimate',
      'Rate limits fall back to the last cached snapshot rather than failing',
      'Works with no Anthropic API key — graph and tour still function',
      'prefers-reduced-motion respected throughout',
    ],
  },
];

const stack = [
  { group: 'Framework', items: ['Next.js 16.3', 'React 19.2', 'TypeScript', 'Turbopack', 'Vercel'] },
  { group: 'Graph',     items: ['React Flow 12.11', 'dagre', 'Custom column packing'] },
  { group: 'Repo I/O',  items: ['@octokit/rest 22', 'Streaming tar reader', 'gunzip'] },
  { group: 'Parsing',   items: ['es-module-lexer 2.3', '@babel/parser 8', 'Regex extractors'] },
  { group: 'AI',        items: ['Anthropic SDK', 'claude-opus-5', 'Provider wrapper'] },
  { group: 'UI',        items: ['Tailwind CSS v4', 'shadcn-style primitives', 'Geist Sans', 'JetBrains Mono', 'lucide-react'] },
  { group: 'Motion',    items: ['framer-motion 12', 'anime.js 4.5'] },
  { group: 'Caching',   items: ['lru-cache 11', 'Upstash Redis'] },
];

const scope = [
  'It is an import graph, not a call graph — no static analysis, no type resolution.',
  'Public repositories only. There is no authentication and nothing is cloned to disk.',
  'It does not do code review or security analysis, and it does not claim to.',
];

const speed = [
  { value: '0.77s', label: 'Landing page' },
  { value: '2.5s', label: '47-file map' },
  { value: '2.9s', label: '400-file map' },
  { value: '~21s', label: 'Cold 1,069-file build' },
];

const CartographerDetail = () => (
  <ProjectPage
    kind="Developer tool"
    title="Codebase Cartographer"
    summary="Paste any public GitHub repository URL and get an interactive, narrated map of its architecture: a dependency graph, a guided tour, and a plain-English explanation of every file, across eight languages. Nothing is cloned to disk."
    links={[
      { label: 'Live app', href: LIVE },
      { label: 'Source', href: GITHUB },
      { label: 'LinkedIn post', href: LINKEDIN },
    ]}
  >
    <Block label="At a glance">
      <Stats items={stats} />
    </Block>

    <Block label="The problem" title="You can read a README in five minutes. The architecture takes days.">
      <p>
        Developers lose entire days to the same problem: working out how an unfamiliar project
        actually fits together. Which file is the entry point? What depends on what? Which twenty
        files matter and which four hundred are noise? Codebase Cartographer compresses that into
        about a minute: paste a URL, and the repository is read through the GitHub API, parsed in
        memory, laid out as an explorable graph, and explained in plain English.
      </p>
    </Block>

    <Block label="What you get" title="Three ways to read a codebase">
      <Rows items={pillars} />
    </Block>

    <Block label="Walkthrough">
      <Video src={YT_EMBED} title="Codebase Cartographer walkthrough" />
      <p><ExternalLink href={YOUTUBE}>Watch on YouTube</ExternalLink></p>
    </Block>

    <Block label="Screens">
      <Gallery screens={screens} />
    </Block>

    <Block label="Languages" title="Eight languages, five ways to resolve an import">
      <p>
        JavaScript, TypeScript, Python, Java, Kotlin, Go, C and C++. Each one owns both halves of
        the problem, extraction and resolution.
      </p>
      <Rows
        items={languages.map((l) => ({
          term: l.lang,
          desc: <><p><code>{l.form}</code></p><p>{l.how}</p></>,
        }))}
      />
      <Gallery screens={langShots} />
    </Block>

    <Block label="Engineering" title="The parts that were actually hard">
      {deepDives.map((d) => (
        <React.Fragment key={d.title}>
          <h4 className="block__title block__sub">{d.title}</h4>
          {d.body.map((p) => <p key={p}>{p}</p>)}
          {d.metric && <p className="muted">From {d.metric.from} to {d.metric.to}.</p>}
        </React.Fragment>
      ))}
    </Block>

    <Block label="Measured" title="Real repositories, real numbers">
      <p>
        Every figure was measured against the live deployment or a local production build, not
        estimated.
      </p>
      <div className="table" tabIndex={0} role="region" aria-label="Measured repositories">
        <table>
          <thead>
            <tr>
              <th>Repository</th>
              <th>Language</th>
              <th className="num">Files</th>
              <th className="num">Imports</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {perf.map((p) => (
              <tr key={p.repo}>
                <td>{p.repo}</td>
                <td>{p.lang}</td>
                <td className="num">{p.files}</td>
                <td className="num">{p.imports}</td>
                <td className="muted">{p.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Stats items={speed} />
    </Block>

    <Block label="Features">
      <Rows items={featureGroups.map((g) => ({ term: g.title, desc: <List items={g.items} /> }))} />
    </Block>

    <Block label="Scope" title="What it deliberately doesn't do">
      <List items={scope} />
      <Figure
        src="/images/cartographer/error-state.webp"
        alt="Error screen explaining what went wrong and what to do next"
        caption="Every failure has a typed, actionable error state rather than a blank screen."
      />
    </Block>

    <Block label="Stack">
      <p>Roughly 6,200 lines across 41 TypeScript and CSS files. Solo project.</p>
      <Rows items={stack.map((s) => ({ term: s.group, desc: s.items.join(', ') }))} />
      <p><ExternalLink href={LIVE}>Map a repository yourself</ExternalLink></p>
    </Block>
  </ProjectPage>
);

export default CartographerDetail;
