import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Reveal, MaskedText, StaggerGroup, StaggerItem } from './motion/Motion';
import './Certificates.css';

/* Rows link to the issuer's verification page rather than to the PDF: a
   credential is worth more when the reader can confirm it at source. The
   row is already an anchor and `idx__view` is deliberately a span, so
   there is nowhere to hang a second link without nesting one anchor
   inside another — the PDF is deployed under public/certificates/ and
   reachable by URL rather than linked from here. */
const certificates = [
  {
    title: 'AI Fluency for Small Businesses',
    issuer: 'Anthropic Education',
    date: 'Aug 2026',
    note:
      'A practical course on putting AI to work in a business rather than talking about it — customer communication, content, research, and the admin that quietly eats a week. The through-line: fluency is less about knowing every tool than about framing a problem well enough that the tool can help.',
    verify: 'https://verify.skilljar.com/c/nafvn5onwtf2',
  },
];

const Certificates = () => (
  <section id="certificates" className="section">
    <div className="section-inner">
      <Reveal>
        <span className="section-tag">Credentials</span>
      </Reveal>

      <h2 className="section-title">
        <MaskedText
          text="Certified along the way"
          wordClassName={(w, i) => (i >= 1 ? 'gradient-text' : '')}
        />
      </h2>

      <Reveal delay={0.1}>
        <p className="idx__lead">
          Courses I've finished, each one verifiable at the source.
        </p>
      </Reveal>

      <StaggerGroup className="idx" stagger={0.05}>
        {certificates.map((c, i) => (
          <StaggerItem key={c.title}>
            <a
              href={c.verify}
              target="_blank"
              rel="noopener noreferrer"
              className="idx__row"
            >
              <span className="idx__num">{String(i + 1).padStart(2, '0')}</span>

              <span className="idx__body">
                <span className="idx__title">{c.title}</span>
                <span className="idx__note">{c.note}</span>
              </span>

              <span className="idx__meta">
                {c.issuer}
                <span className="cert__date">{c.date}</span>
              </span>

              <span className="idx__view">
                Verify
                <FiArrowUpRight size={15} />
              </span>
            </a>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  </section>
);

export default Certificates;
