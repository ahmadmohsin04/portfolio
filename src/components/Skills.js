import React from 'react';
import { FaReact, FaNodeJs, FaJava } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTypescript,
  SiPython,
  SiSupabase,
  SiDocker,
  SiFlutter,
} from 'react-icons/si';
import { Reveal, MaskedText, StaggerGroup, StaggerItem } from './motion/Motion';
import './Skills.css';

/* Ordered by how much of the work on this page each one carries, so the
   list agrees with the projects underneath it. Next.js has a black mark,
   which would vanish on the dark theme, so it takes the ink colour. */
const skills = [
  {
    icon: <FaReact size={36} />,
    name: 'React',
    color: '#61dafb',
    desc: 'Component-driven frontends, from Al-Mushtaraka to this site.',
  },
  {
    icon: <SiNextdotjs size={36} />,
    name: 'Next.js',
    color: 'var(--ink)',
    desc: 'Full-stack React with server routes — the base of Codebase Cartographer.',
  },
  {
    icon: <SiTypescript size={36} />,
    name: 'TypeScript',
    color: '#3178c6',
    desc: 'Typed JavaScript for code that has to stay correct as it grows.',
  },
  {
    icon: <FaNodeJs size={36} />,
    name: 'Node.js',
    color: '#68a063',
    desc: 'RESTful APIs, server-side logic, and backend services.',
  },
  {
    icon: <SiPython size={36} />,
    name: 'Python',
    color: '#3776ab',
    desc: 'Data work with pandas — the engine of the real-time stock pipeline.',
  },
  {
    icon: <SiSupabase size={36} />,
    name: 'Supabase',
    color: '#3ecf8e',
    desc: 'Postgres, auth and storage behind a production trading platform.',
  },
  {
    icon: <SiDocker size={36} />,
    name: 'Docker',
    color: '#2496ed',
    desc: 'Containerised services that run the same everywhere.',
  },
  {
    icon: <SiFlutter size={36} />,
    name: 'Flutter & Dart',
    color: '#54c5f8',
    desc: 'Cross-platform mobile apps from a single codebase.',
  },
  {
    icon: <FaJava size={36} />,
    name: 'Java',
    color: '#f89820',
    desc: 'Where it all began — OOP fundamentals and desktop apps.',
  },
];

const Skills = () => (
  <section id="skills" className="section">
    <div className="section-inner">
      <Reveal>
        <span className="section-tag">Tech Stack</span>
      </Reveal>

      <h2 className="section-title">
        <MaskedText
          text="Tools I build with"
          wordClassName={(w, i) => (i >= 2 ? 'gradient-text' : '')}
        />
      </h2>

      <Reveal delay={0.1}>
        <p className="idx__lead">
          The stack behind the projects below, roughly in order of how much they lean on it.
        </p>
      </Reveal>

      <StaggerGroup className="idx" stagger={0.07}>
        {skills.map((skill, i) => (
          <StaggerItem key={skill.name}>
            <div className="idx__row idx__row--static">
              <span className="idx__num">{String(i + 1).padStart(2, '0')}</span>

              <span className="idx__body">
                <span className="idx__title">
                  <span className="skills__icon" style={{ color: skill.color }} aria-hidden="true">
                    {skill.icon}
                  </span>
                  {skill.name}
                </span>
              </span>

              <span className="idx__meta">{skill.desc}</span>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  </section>
);

export default Skills;
