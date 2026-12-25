import React, { useEffect, useRef, useState } from 'react';
import { Page, Section, ExternalLink } from './Layout';
import '../styles/project.css';

/* The parts every project page is assembled from. */

export const ProjectPage = ({ kind, title, summary, links, meta, children }) => (
  <Page>
    <header className="section project__head">
      <p className="section__label">{kind}</p>
      <div>
        <h1 className="project__title">{title}</h1>
        <p className="project__summary">{summary}</p>
        <div className="links">
          {links.map(({ label, ...rest }) => (
            <ExternalLink key={label} {...rest}>{label}</ExternalLink>
          ))}
        </div>
        {meta && <p className="project__meta">{meta}</p>}
      </div>
    </header>
    {children}
  </Page>
);

export const Block = ({ label, title, children }) => (
  <Section label={label} className="block">
    {title && <h3 className="block__title">{title}</h3>}
    {children}
  </Section>
);

export const Stats = ({ items }) => (
  <dl className="stats">
    {items.map((s) => (
      <div key={s.label}>
        <dt>{s.value}</dt>
        <dd>{s.label}</dd>
      </div>
    ))}
  </dl>
);

/* `items` are { term, note?, desc }, where desc can be any markup. */
export const Rows = ({ items }) => (
  <dl className="rows">
    {items.map(({ term, note, desc }) => (
      <div key={term}>
        <dt>
          {term}
          {note && <small>{note}</small>}
        </dt>
        <dd>{desc}</dd>
      </div>
    ))}
  </dl>
);

export const List = ({ items }) => (
  <ul className="list">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
);

export const Figure = ({ src, alt, caption }) => (
  <figure className="figure">
    <img src={src} alt={alt} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>
);

export const Video = ({ src, title }) => (
  <iframe
    className="video"
    src={src}
    title={title}
    loading="lazy"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
  />
);

/* A native dialog, so Escape, focus and the page behind it are handled
   by the browser. */
const Lightbox = ({ screens, index, onMove, onClose }) => {
  const ref = useRef(null);
  const screen = screens[index];
  const move = (by) => onMove((index + by + screens.length) % screens.length);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };

  return (
    <dialog ref={ref} className="lightbox" aria-label={screen.title} onClose={onClose} onKeyDown={onKeyDown}>
      <div className="lightbox__bar">
        <button type="button" onClick={() => move(-1)}>Previous</button>
        <button type="button" onClick={() => move(1)}>Next</button>
        <span className="muted">{index + 1} of {screens.length}</span>
        <button type="button" onClick={() => ref.current.close()}>Close</button>
      </div>
      <img src={screen.img} alt={screen.title} />
      <p>{screen.title}. {screen.desc}</p>
    </dialog>
  );
};

export const Gallery = ({ screens }) => {
  const [open, setOpen] = useState(null);

  return (
    <>
      <div className="gallery">
        {screens.map((s, i) => (
          <button key={s.title} type="button" onClick={() => setOpen(i)}>
            <img src={s.img} alt="" loading="lazy" decoding="async" />
            <span className="gallery__title">{s.title}</span>
            <span className="gallery__desc">{s.desc}</span>
          </button>
        ))}
      </div>
      {open !== null && (
        <Lightbox screens={screens} index={open} onMove={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
};
