import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { FaLinkedin } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { SwapLines, EASE, INTRO_REVEAL_AT } from './motion/Motion';
import './Hero.css';

const words = [
  'Full Stack Developer',
  'React & Node.js Engineer',
  'Flutter Developer',
  'Problem Solver',
];

/* The hero rises into the gap the intro leaves behind. Taken from the
   intro itself rather than restated here — the two were kept in step by
   hand, which drifts the moment a beat of the opening is retimed. */
const NAME_DELAY = INTRO_REVEAL_AT;

/* Split a phrase across two rows so every arrangement occupies the
   same two-line block — the hero must not change height mid-swap. */
const twoRows = (phrase) => {
  const w = phrase.split(' ');
  const cut = Math.ceil(w.length / 2);
  return [w.slice(0, cut), w.slice(cut)];
};

const NAME_ROWS = [['Ahmad'], ['Mohsin']];

/* Name and role trade sides on every swap, and the role advances each
   time it comes back around: the reference's "same content, re-split"
   idea applied to a name and a job title. */
const PHRASES = words.flatMap((role) => [
  { left: NAME_ROWS, right: twoRows(role) },
  { left: twoRows(role), right: NAME_ROWS },
]);

/* Stacked on a phone the two sides are no longer left and right, they are
   above and below — so trading them would drop the name underneath the
   job title every other beat, and the block reads "Full Stack Developer
   Ahmad Mohsin". On a portfolio the name leads. Same roles, same cycle,
   just no swap. */
const PHRASES_STACKED = words.map((role) => ({
  left: NAME_ROWS,
  right: twoRows(role),
}));

const STACKED = '(max-width: 700px)';

// Read at load rather than typed in, so the page never shows last year.
const YEAR = new Date().getFullYear();

const Hero = () => {
  const reduced = useReducedMotion();

  const [stacked, setStacked] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia(STACKED).matches
  );

  React.useEffect(() => {
    const mq = window.matchMedia(STACKED);
    const onChange = (e) => setStacked(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const rise = (delay) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <section id="hero" className="hero">
      {/* The animated columns are decorative duplicates of this line —
          they carry no readable order, so the real heading lives here. */}
      <h1 className="sr-only">Ahmad Mohsin — Full Stack Developer</h1>

      <div className="hero__inner">
        <motion.div className="hero__eyebrow" {...rise(NAME_DELAY - 0.2)}>
          <span className="hero__eyebrow-dot" />
          <span className="hero__eyebrow-text">A Portfolio by</span>
        </motion.div>

        <div className="hero__display" aria-hidden="true">
          <SwapLines phrases={stacked ? PHRASES_STACKED : PHRASES} startDelay={NAME_DELAY} />
        </div>

        <motion.div className="hero__meta" {...rise(NAME_DELAY + 0.42)}>
          <p className="hero__bio">
            Software engineer exploring the full spectrum of tech — from mobile apps to scalable
            web platforms.
          </p>

          <div className="hero__facts">
            <p className="hero__location">Lahore, Pakistan · {YEAR}</p>

            <div className="hero__actions">
              <a
                href="https://www.linkedin.com/in/ahmad-mohsin01"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <FaLinkedin size={15} />
                LinkedIn
              </a>
              <a href="#contact" className="btn btn--ghost" onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                <HiMail size={16} />
                Get in Touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Kinetic band, built from the same role list the typewriter uses */}
      <motion.div className="marquee hero__marquee" aria-hidden="true" {...rise(NAME_DELAY + 0.6)}>
        <div className="marquee__track">
          {[...words, ...words].map((w, i) => (
            <React.Fragment key={`${w}-${i}`}>
              <span className="marquee__item">{w}</span>
              <span className="marquee__dot" />
            </React.Fragment>
          ))}
        </div>
      </motion.div>

      <motion.button
        className="hero__scroll-cta"
        onClick={scrollToAbout}
        aria-label="Scroll down"
        {...rise(NAME_DELAY + 0.75)}
      >
        <FiArrowDown size={16} />
        <span>Scroll</span>
      </motion.button>
    </section>
  );
};

export default Hero;
