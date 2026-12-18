import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowUpRight, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaLinkedin, FaExternalLinkAlt, FaYoutube, FaTiktok } from 'react-icons/fa';
import '../App.css';
import './AlmushtarakaDetail.css';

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

const role = ['Design', 'Development', 'Content', 'Photo editing', '3D product videos', 'SEO', 'Launch'];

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
  { label: 'Model', desc: 'A three.js 3D model of each machine, built from its photos.' },
  { label: 'Voice', desc: 'English and Arabic voice-overs recorded with ElevenLabs.' },
  { label: 'Render', desc: 'Rendered frame by frame in headless Edge via Puppeteer, timed to the voice, and encoded with ffmpeg.' },
  { label: 'Check', desc: 'Speech timing verified automatically with Whisper before anything ships.' },
];

const videoMachines = [
  'DBL-4000 STD',
  'DBL-5000 DLX',
  'DBL Customized, plus an "At Work" film',
  'DBL-STAR, Standard and Deluxe',
  'Whacheon Surface Grinder, plus a contour-map version',
];

const stack = [
  { area: 'Front end', tools: 'React 19, React Router 7, Create React App' },
  { area: '3D', tools: 'three.js' },
  { area: 'Back end and database', tools: 'Supabase (Postgres, auth, row-level data)' },
  { area: 'PDFs', tools: 'jsPDF, jspdf-autotable, html2canvas' },
  { area: 'E-signature', tools: 'react-signature-canvas' },
  { area: 'Hosting and CI', tools: 'GitHub + Vercel, every push to main deploys' },
  { area: 'SEO', tools: 'Custom pre-render script, sitemap, Search Console' },
  { area: 'Video', tools: 'three.js, Puppeteer, ffmpeg, ElevenLabs, faster-whisper' },
  { area: 'Images', tools: 'Python, OpenCV, ONNX Runtime (BiRefNet)' },
];

const workflow = [
  { title: 'Approved before it is built', desc: 'Designs are shown as full-size desktop mockups and signed off before any code is written.' },
  { title: 'Previewed before it is live', desc: 'Every change is previewed locally with sample data, never real customer data, and pushed only on the client\u2019s approval.' },
  { title: 'Written up after every session', desc: 'A dated "Work done" PDF, with screenshots of what went live.' },
];

const results = [
  'A bilingual catalogue of 10 machines across 17 categories, each with photos, specs and a brochure.',
  'Pages indexed by Google, with the main product page reaching the top position for its search terms.',
  'Staff add a machine and its photos and have it live the same day. The latest, the Hobbing Machine, went up on 18 Dec 2026.',
  'More than 24 finished video files across YouTube and short-video platforms.',
];

const tech = ['React 19', 'three.js', 'Supabase', 'jsPDF', 'Vercel', 'Puppeteer', 'ffmpeg', 'ElevenLabs', 'Whisper', 'OpenCV', 'ONNX Runtime'];

const AlmushtarakaDetail = () => {
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (lightbox === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((i) => (i + 1) % screens.length);
      if (e.key === 'ArrowLeft') setLightbox((i) => (i - 1 + screens.length) % screens.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div className="detail-page app">
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>

      <div className="detail__topbar">
        <div className="detail__topbar-inner">
          <button className="detail__back-btn" onClick={() => navigate(-1)}>
            <FiArrowLeft size={18} />
            Back to Portfolio
          </button>
        </div>
      </div>

      <div className="detail__content">

        {/* ─── Hero ─── */}
        <div className="detail__hero">
          <span className="section-tag">Client work · UAE · Feb 2026 – now</span>
          <h1 className="detail__title">
            Al Mushtaraka <span className="amtc-accent">Trading Co.</span>
          </h1>
          <p className="detail__tagline">
            A bilingual website, a staff system and a library of 3D product videos for a UAE
            dealer in industrial and workshop machinery: brake disc and drum lathes, lathes,
            grinders and hobbing machines. The official partner of Auto Pro-Up, Korea.
          </p>

          <div className="detail__hero-actions">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="btn amtc-btn--primary">
              <span className="amtc-live-dot" />
              Visit the Live Site
            </a>
            <a href={SITE_AR} target="_blank" rel="noopener noreferrer" className="btn btn--ghost amtc-btn--ar" lang="ar">
              العربية
              <FaExternalLinkAlt size={11} />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <FaLinkedin size={15} />
              Post
            </a>
          </div>

          <ul className="amtc-role" aria-label="My role">
            {role.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        {/* ─── Stats ─── */}
        <div className="amtc-stats">
          {stats.map((s) => (
            <div key={s.label} className="amtc-stat">
              <div className="amtc-stat__value">{s.value}</div>
              <div className="amtc-stat__label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ─── Problem ─── */}
        <div className="detail__section">
          <span className="section-tag">The Problem</span>
          <h2 className="detail__section-title">
            Selling machines over <span className="amtc-accent">WhatsApp</span>
          </h2>
          <p className="amtc-prose">
            The company sold mainly through WhatsApp and word of mouth. It had no proper catalogue,
            no Arabic version, a weak presence on Google, and no clean way for staff to manage
            products, customers and sale agreements. I took it from there to a live bilingual
            catalogue, a back office the staff run themselves, and a video for every flagship
            machine. 84 commits so far, and still going.
          </p>
        </div>

        {/* ─── Screens ─── */}
        <div className="detail__section">
          <span className="section-tag">Screens</span>
          <h2 className="detail__section-title">
            The site, <span className="amtc-accent">live</span>
          </h2>
          <p className="detail__section-sub">Captured from almushtaraka.com. Click any screen to expand it.</p>

          <div className="amtc-gallery">
            {screens.map((s, i) => (
              <button key={s.title} type="button" className="amtc-shot" onClick={() => setLightbox(i)}>
                <span className="amtc-shot__img-wrap">
                  <img src={s.img} alt={s.title} loading="lazy" decoding="async" />
                </span>
                <span className="amtc-shot__title">{s.title}</span>
                <span className="amtc-shot__desc">{s.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ─── What was built ─── */}
        <div className="detail__section">
          <span className="section-tag">What I Built</span>
          <h2 className="detail__section-title">
            Three systems, <span className="amtc-accent">one company</span>
          </h2>

          <div className="amtc-parts">
            {parts.map((p, i) => (
              <div key={p.title} className="amtc-part">
                <div className="amtc-part__head">
                  <span className="amtc-part__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="amtc-part__title">{p.title}</h3>
                  <p className="amtc-part__intro">{p.intro}</p>
                </div>
                <ul className="amtc-list">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* The brochure gets a row of its own rather than floating under
              the list: alone, it left half the width empty. */}
          <div className="amtc-part amtc-brochure">
            <div className="amtc-part__head">
              <span className="amtc-part__num">In detail</span>
              <h3 className="amtc-part__title">A brochure for every machine</h3>
              <p className="amtc-part__intro">
                Every product page has a Download brochure button. A pop-up asks English or
                Arabic, and the PDF is built there and then in the visitor&rsquo;s browser from
                the machine&rsquo;s own photos, specs and accessories, so a machine staff add
                today has its brochure today.
              </p>
              <ul className="amtc-list amtc-list--tight">
                <li>English pages are drawn with jsPDF.</li>
                <li>jsPDF can&rsquo;t lay out Arabic, so each Arabic page is drawn on a canvas, where the browser joins the letters and orders the text, then placed into the PDF.</li>
                <li>Every position is mirrored right to left, so one layout serves both languages.</li>
                <li>A photo that fails to load is skipped, so it never stops the download.</li>
              </ul>
            </div>
            <figure className="amtc-figure">
              <img src={`${IMG}/brochure.webp`} alt="First page of the DBL Customized brochure" loading="lazy" decoding="async" />
              <figcaption>The DBL Customized brochure, first page.</figcaption>
            </figure>
          </div>
        </div>

        {/* ─── Product videos ─── */}
        <div className="detail__section">
          <span className="section-tag">3D Product Videos</span>
          <h2 className="detail__section-title">
            Six machines, <span className="amtc-accent">two languages</span>
          </h2>
          <p className="amtc-prose">
            Each machine got a 3D video built from its photos, in English and Arabic, in
            horizontal for YouTube and vertical for Shorts and TikTok, with a designed thumbnail
            for each.
          </p>

          <div className="amtc-split">
            <figure className="amtc-figure">
              <img src={`${IMG}/video-frame.webp`} alt="YouTube thumbnail for the DBL-STAR video, showing the 3D Standard and Deluxe models" loading="lazy" decoding="async" />
              <figcaption>The DBL-STAR thumbnail, with both 3D models.</figcaption>
            </figure>

            <div>
              <div className="amtc-subhead">The machines</div>
              <ul className="amtc-list amtc-list--tight">
                {videoMachines.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <div className="amtc-channels">
                <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  <FaYoutube size={15} />
                  YouTube
                  <FaExternalLinkAlt size={10} />
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  <FaTiktok size={14} />
                  TikTok
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>
          </div>

          <div className="amtc-steps">
            {videoSteps.map((s, i) => (
              <div key={s.label} className="amtc-step">
                <span className="amtc-step__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="amtc-step__label">{s.label}</span>
                <span className="amtc-step__desc">{s.desc}</span>
              </div>
            ))}
          </div>

          <blockquote className="amtc-note">
            <span className="amtc-note__tag">Caught by the check</span>
            The Arabic voice-over read the hyphen in "DBL-STAR" as the Arabic word for "police".
            Whisper flagged it, and the line was re-recorded and spliced back in.
          </blockquote>
        </div>

        {/* ─── Photography ─── */}
        <div className="detail__section">
          <span className="section-tag">Product Photography</span>
          <h2 className="detail__section-title">
            From WhatsApp photos to a <span className="amtc-accent">catalogue</span>
          </h2>

          <div className="amtc-split amtc-split--flip">
            <div>
              <ul className="amtc-list">
                <li>Photos sent over WhatsApp, corrected in Python and OpenCV: colour cast removed, brightness evened out, noise reduced, sharpened.</li>
                <li>A background-segmentation model, BiRefNet run with ONNX Runtime, outlines the machine so the workshop behind it can be blurred and darkened, or replaced with clean white, without cutting any part of the machine off.</li>
                <li>Main photos widened to the site&rsquo;s 4:3 card shape, so no machine is cropped.</li>
              </ul>
            </div>
            <figure className="amtc-figure">
              <img src={`${IMG}/photo-before-after.webp`} alt="Two hobbing machine photos, each shown before and after editing" loading="lazy" decoding="async" />
              <figcaption>Hobbing machine: each pair is before, then after.</figcaption>
            </figure>
          </div>
        </div>

        {/* ─── Stack ─── */}
        <div className="detail__section">
          <span className="section-tag">Tech Stack</span>
          <h2 className="detail__section-title">
            What it <span className="amtc-accent">runs on</span>
          </h2>

          <div className="amtc-table">
            {stack.map((s) => (
              <div key={s.area} className="amtc-table__row">
                <div className="amtc-table__area">{s.area}</div>
                <div className="amtc-table__tools">{s.tools}</div>
              </div>
            ))}
          </div>

          <div className="detail__tech-strip amtc-tags">
            {tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>

        {/* ─── Way of working ─── */}
        <div className="detail__section">
          <span className="section-tag">Way of Working</span>
          <h2 className="detail__section-title">
            Nothing goes live <span className="amtc-accent">unseen</span>
          </h2>

          <div className="amtc-table">
            {workflow.map((p, i) => (
              <div key={p.title} className="amtc-table__row">
                <div className="amtc-table__area">
                  <span className="amtc-table__num">{String(i + 1).padStart(2, '0')}</span>
                  {p.title}
                </div>
                <div className="amtc-table__tools">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── Results ─── */}
        <div className="detail__section">
          <span className="section-tag">Results</span>
          <h2 className="detail__section-title">
            Where it <span className="amtc-accent">stands</span>
          </h2>

          <ul className="amtc-list amtc-list--results">
            {results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>

          <a href={SITE} target="_blank" rel="noopener noreferrer" className="amtc-cta">
            <span>
              <span className="amtc-cta__label">See it for yourself</span>
              <span className="amtc-cta__url">almushtaraka.com</span>
            </span>
            <FiArrowUpRight size={28} />
          </a>
        </div>

      </div>

      {lightbox !== null && (
        <div className="amtc-lightbox" role="dialog" aria-modal="true" aria-label={screens[lightbox].title} onClick={() => setLightbox(null)}>
          <button type="button" className="amtc-lightbox__close" aria-label="Close" onClick={() => setLightbox(null)}>
            <FiX size={22} />
          </button>
          <button
            type="button"
            className="amtc-lightbox__nav amtc-lightbox__nav--prev"
            aria-label="Previous screen"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i - 1 + screens.length) % screens.length); }}
          >
            <FiChevronLeft size={26} />
          </button>
          <figure className="amtc-lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={screens[lightbox].img} alt={screens[lightbox].title} />
            <figcaption>{screens[lightbox].title} — {screens[lightbox].desc}</figcaption>
          </figure>
          <button
            type="button"
            className="amtc-lightbox__nav amtc-lightbox__nav--next"
            aria-label="Next screen"
            onClick={(e) => { e.stopPropagation(); setLightbox((i) => (i + 1) % screens.length); }}
          >
            <FiChevronRight size={26} />
          </button>
        </div>
      )}

      <footer className="footer">
        <p>© {new Date().getFullYear()} Developed by <span className="gradient-text">Ahmad Mohsin</span></p>
      </footer>
    </div>
  );
};

export default AlmushtarakaDetail;
