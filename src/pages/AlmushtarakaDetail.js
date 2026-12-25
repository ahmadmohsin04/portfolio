import React from 'react';
import {
  ProjectPage,
  Block,
  Stats,
  Rows,
  List,
  Figure,
  Gallery,
} from '../components/Project';
import { ExternalLink } from '../components/Layout';

const SITE     = 'https://www.almushtaraka.com';
const SITE_AR  = 'https://www.almushtaraka.com/ar';
const YOUTUBE  = 'https://www.youtube.com/@almushtarakauae';
const TIKTOK   = 'https://www.tiktok.com/@almushtarakauae';
const LINKEDIN = 'https://www.linkedin.com/posts/ahmad-mohsin01_react-supabase-fullstack-ugcPost-7496620907826892800-dB8_/';

const IMG = '/images/almushtaraka';

const stats = [
  { value: '10', label: 'Machines in a bilingual catalogue' },
  { value: '17', label: 'Product categories' },
  { value: '~320', label: 'Text entries translated to Arabic' },
  { value: '24+', label: 'Finished 3D video files' },
];

const role = ['design', 'development', 'content', 'photo editing', '3D product videos', 'SEO', 'launch'];

/* Public pages only. The staff Command Centre holds real customer
   records and signed agreements, so it is described, never pictured. */
const screens = [
  { img: `${IMG}/home-en.webp`, title: 'Home, in English', desc: 'A real-time three.js lathe beside the exclusive-distributor certificate.' },
  { img: `${IMG}/home-ar.webp`, title: 'Home, in Arabic', desc: 'The same page under /ar: right-to-left layout, Tajawal type, every line translated.' },
  { img: `${IMG}/products.webp`, title: 'Products', desc: 'The catalogue with its category filter and live machine counts.' },
  { img: `${IMG}/product.webp`, title: 'A product page', desc: 'Photo, specs, enquiry, brochure download and the machine\u2019s walkthrough video.' },
];

const parts = [
  {
    label: 'Website',
    title: 'A bilingual public website',
    intro: 'Every page exists twice, in English and in Arabic, built around one job: getting a workshop owner from "what is this machine" to an enquiry.',
    points: [
      'Home, Products with a category filter, Product detail, About (Greetings and History tabs, certificate), Contact, and a dedicated UAE landing page for brake disc lathes.',
      'A full Arabic site under /ar: right-to-left layout, the Tajawal font, and about 320 translated entries so every machine name, spec and description has an Arabic version.',
      'An interactive three.js model of a lathe in the home page hero.',
      'Product pages with a photo gallery, condition and availability labels, unlimited spec rows and an accessories section.',
      '"Enquire about this machine" opens Contact with the machine already named, beside WhatsApp, email and call cards.',
      'A brochure PDF for every machine, generated in the browser in English or Arabic.',
      'A Watch button that plays the machine\u2019s video in the visitor\u2019s language.',
    ],
  },
  {
    label: 'Staff system',
    title: 'The staff Command Centre',
    intro: 'A private area at /hub where staff run the catalogue and the paperwork themselves, without touching code.',
    points: [
      'Staff login, with passwords hashed in the database by a trigger.',
      'Manage Products: add, edit, hide and reorder machines, photos and specs.',
      'A customer list, and sale agreements with instalment plans and a PDF preview.',
      'Online e-signature: the customer signs from a private link (/sign/:token) on their own device.',
      'A dashboard with quick actions and recent activity.',
    ],
  },
  {
    label: 'Search',
    title: 'Search ranking',
    intro: 'A React app hands Google an empty page unless you do something about it, so I did.',
    points: [
      'Pre-rendered HTML for every product page and an automatic sitemap.xml, both generated at build time.',
      'Video metadata (title, upload date, length, language) for every embedded video.',
      'Google Search Console set up and the sitemap submitted.',
      'Found and fixed a bug that had marked one product page "noindex".',
    ],
  },
];

const videoSteps = [
  { term: 'Model', desc: 'A three.js 3D model of each machine, built from its photos.' },
  { term: 'Voice', desc: 'English and Arabic voice-overs recorded with ElevenLabs.' },
  { term: 'Render', desc: 'Rendered frame by frame in headless Edge via Puppeteer, timed to the voice, and encoded with ffmpeg.' },
  { term: 'Check', desc: 'Speech timing verified automatically with Whisper before anything ships.' },
];

const videoMachines = [
  'DBL-4000 STD',
  'DBL-5000 DLX',
  'DBL Customized, plus an "At Work" film',
  'DBL-STAR, Standard and Deluxe',
  'Whacheon Surface Grinder, plus a contour-map version',
];

const stack = [
  { term: 'Front end', desc: 'React 19, React Router 7, Create React App' },
  { term: '3D', desc: 'three.js' },
  { term: 'Back end and database', desc: 'Supabase (Postgres, auth, row-level data)' },
  { term: 'PDFs', desc: 'jsPDF, jspdf-autotable, html2canvas' },
  { term: 'E-signature', desc: 'react-signature-canvas' },
  { term: 'Hosting and CI', desc: 'GitHub + Vercel, every push to main deploys' },
  { term: 'SEO', desc: 'Custom pre-render script, sitemap, Search Console' },
  { term: 'Video', desc: 'three.js, Puppeteer, ffmpeg, ElevenLabs, faster-whisper' },
  { term: 'Images', desc: 'Python, OpenCV, ONNX Runtime (BiRefNet)' },
];

const workflow = [
  { term: 'Approved before it is built', desc: 'Designs are shown as full-size desktop mockups and signed off before any code is written.' },
  { term: 'Previewed before it is live', desc: 'Every change is previewed locally with sample data, never real customer data, and pushed only on the client\u2019s approval.' },
  { term: 'Written up after every session', desc: 'A dated "Work done" PDF, with screenshots of what went live.' },
];

const results = [
  'A bilingual catalogue of 10 machines across 17 categories, each with photos, specs and a brochure.',
  'Pages indexed by Google, with the main product page reaching the top position for its search terms.',
  'Staff add a machine and its photos and have it live the same day. The latest, the Hobbing Machine, went up on 18 Dec 2026.',
  'More than 24 finished video files across YouTube and short-video platforms.',
];

const brochure = [
  'English pages are drawn with jsPDF.',
  'jsPDF can\u2019t lay out Arabic, so each Arabic page is drawn on a canvas, where the browser joins the letters and orders the text, then placed into the PDF.',
  'Every position is mirrored right to left, so one layout serves both languages.',
  'A photo that fails to load is skipped, so it never stops the download.',
];

const photography = [
  'Photos sent over WhatsApp, corrected in Python and OpenCV: colour cast removed, brightness evened out, noise reduced, sharpened.',
  'A background-segmentation model, BiRefNet run with ONNX Runtime, outlines the machine so the workshop behind it can be blurred and darkened, or replaced with clean white, without cutting any part of the machine off.',
  'Main photos widened to the site\u2019s 4:3 card shape, so no machine is cropped.',
];

const AlmushtarakaDetail = () => (
  <ProjectPage
    kind="Client work, UAE, since Feb 2026"
    title="Al Mushtaraka Trading Co."
    summary="A bilingual website, a staff system and a library of 3D product videos for a UAE dealer in industrial and workshop machinery: brake disc and drum lathes, lathes, grinders and hobbing machines. The official partner of Auto Pro-Up, Korea."
    links={[
      { label: 'Live site', href: SITE },
      { label: 'العربية', href: SITE_AR, lang: 'ar' },
      { label: 'LinkedIn post', href: LINKEDIN },
    ]}
    meta={`My role: ${role.join(', ')}.`}
  >
    <Block label="At a glance">
      <Stats items={stats} />
    </Block>

    <Block label="The problem" title="Selling machines over WhatsApp">
      <p>
        The company sold mainly through WhatsApp and word of mouth. It had no proper catalogue,
        no Arabic version, a weak presence on Google, and no clean way for staff to manage
        products, customers and sale agreements. I took it from there to a live bilingual
        catalogue, a back office the staff run themselves, and a video for every flagship
        machine. 84 commits so far, and still going.
      </p>
    </Block>

    <Block label="Screens">
      <Gallery screens={screens} />
    </Block>

    {parts.map((p) => (
      <Block key={p.title} label={p.label} title={p.title}>
        <p>{p.intro}</p>
        <List items={p.points} />
      </Block>
    ))}

    <Block label="Brochures" title="A brochure for every machine">
      <p>
        Every product page has a Download brochure button. A pop-up asks English or Arabic, and
        the PDF is built there and then in the visitor&rsquo;s browser from the machine&rsquo;s
        own photos, specs and accessories, so a machine staff add today has its brochure today.
      </p>
      <div className="beside">
        <List items={brochure} />
        <Figure
          src={`${IMG}/brochure.webp`}
          alt="First page of the DBL Customized brochure"
          caption="The DBL Customized brochure, first page."
        />
      </div>
    </Block>

    <Block label="3D product videos" title="Six machines, two languages">
      <p>
        Each machine got a 3D video built from its photos, in English and Arabic, in horizontal
        for YouTube and vertical for Shorts and TikTok, with a designed thumbnail for each.
      </p>
      <Figure
        src={`${IMG}/video-frame.webp`}
        alt="YouTube thumbnail for the DBL-STAR video, showing the 3D Standard and Deluxe models"
        caption="The DBL-STAR thumbnail, with both 3D models."
      />
      <Rows items={[...videoSteps, { term: 'The machines', desc: <List items={videoMachines} /> }]} />
      <p>
        The check earns its place: the Arabic voice-over read the hyphen in &ldquo;DBL-STAR&rdquo;
        as the Arabic word for &ldquo;police&rdquo;. Whisper flagged it, and the line was
        re-recorded and spliced back in.
      </p>
      <div className="links">
        <ExternalLink href={YOUTUBE}>YouTube</ExternalLink>
        <ExternalLink href={TIKTOK}>TikTok</ExternalLink>
      </div>
    </Block>

    <Block label="Photography" title="From WhatsApp photos to a catalogue">
      <Figure
        src={`${IMG}/photo-before-after.webp`}
        alt="Two hobbing machine photos, each shown before and after editing"
        caption="Hobbing machine: each pair is before, then after."
      />
      <List items={photography} />
    </Block>

    <Block label="Stack">
      <Rows items={stack} />
    </Block>

    <Block label="Way of working" title="Nothing goes live unseen">
      <Rows items={workflow} />
    </Block>

    <Block label="Results">
      <List items={results} />
      <p><ExternalLink href={SITE}>Visit almushtaraka.com</ExternalLink></p>
    </Block>
  </ProjectPage>
);

export default AlmushtarakaDetail;
