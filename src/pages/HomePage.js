import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { Page, Section, ExternalLink } from '../components/Layout';
import '../styles/home.css';

const projects = [
  {
    title: 'Al Mushtaraka',
    desc: 'A bilingual English and Arabic catalogue, staff system and 3D product videos for a UAE machinery dealer.',
    stack: 'React, Supabase, three.js',
    link: '/projects/almushtaraka',
    shot: '/images/almushtaraka/home-en.webp',
  },
  {
    title: 'Codebase Cartographer',
    desc: 'Paste a public GitHub repository and get an interactive, narrated map of its architecture.',
    stack: 'Next.js, TypeScript, Anthropic API',
    link: '/projects/codebase-cartographer',
    shot: '/images/cartographer/overview.webp',
  },
  {
    title: 'Real-Time Stock Pipeline',
    desc: 'An automated pipeline that ingests live stock prices, computes trading metrics and charts them.',
    stack: 'Python, pandas, Docker',
    link: '/projects/stock-pipeline',
    shot: '/images/stock-pipeline/dashboard.png',
  },
];

const tools = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Supabase', 'Docker', 'Flutter', 'Java',
];

/* Links to the issuer's verification page rather than the PDF: a
   credential is worth more when it can be confirmed at source. */
const certificates = [
  {
    title: 'AI Fluency for Small Businesses',
    meta: 'Anthropic Education, Aug 2026',
    verify: 'https://verify.skilljar.com/c/nafvn5onwtf2',
  },
];

const HomePage = () => {
  // The last project pointed at stays on show, starting with the first.
  const [active, setActive] = useState(0);

  const preview = (
    <div className="work__preview" aria-hidden="true">
      {projects.map((p, i) => (
        <img
          key={p.link}
          src={p.shot}
          alt=""
          loading="lazy"
          decoding="async"
          className={i === active ? 'is-active' : ''}
        />
      ))}
    </div>
  );

  return (
    <Page>
      <h1 className="intro">
        I&rsquo;m Ahmad, a full stack developer in Lahore. I build web platforms with React,
        Next.js and Node.js.
      </h1>

      <Section id="work" label="Work" aside={preview}>
        <ul className="work">
          {projects.map((p, i) => (
            <li key={p.link}>
              <Link
                to={p.link}
                className="work__row"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <h3 className="work__title">{p.title}</h3>
                <p className="work__desc">{p.desc}</p>
                <div className="work__side">
                  <p className="work__stack">{p.stack}</p>
                  <span className="work__view">
                    View project
                    <FiArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="about" label="About" className="prose">
        <p>
          I&rsquo;m studying software engineering at the University of Management and Technology
          (UMT) in Lahore. I built mobile apps with Android Studio and Flutter before moving to
          full stack web development, which is where I spend my time now.
        </p>
        <p>Away from code, I watch a lot of films and follow football.</p>
      </Section>

      <Section label="Tools">
        <p>{tools.join(', ')}</p>
      </Section>

      <Section label="Certificates">
        {certificates.map((c) => (
          <div key={c.title} className="cert">
            <p><ExternalLink href={c.verify}>{c.title}</ExternalLink></p>
            <p className="cert__meta">{c.meta}</p>
          </div>
        ))}
      </Section>

      <Section id="contact" label="Contact" className="contact">
        <a href="mailto:business.ahmadmohsin@gmail.com" className="link contact__email">
          business.ahmadmohsin@gmail.com
        </a>
        <div className="links">
          <ExternalLink href="https://github.com/ahmadmohsin04">GitHub</ExternalLink>
          <ExternalLink href="https://www.linkedin.com/in/ahmad-mohsin01">LinkedIn</ExternalLink>
        </div>
      </Section>
    </Page>
  );
};

export default HomePage;
