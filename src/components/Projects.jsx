import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Rocket, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Projects() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const slotRefs = useRef([]);

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  // Smooth scroll-driven 3D perspective motion (safe hit-testing)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const update3DScroll = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const isMobile = window.innerWidth <= 760;

      slotRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const raw = (vh * 0.5 - centerY) / (vh * 0.8);
        const progress = Math.max(-1.1, Math.min(1.1, raw));
        const absP = Math.min(1, Math.abs(progress));

        // Gentle dead-zone near center so cards settle squarely & click effortlessly
        const easedAbs = absP <= 0.2 ? 0 : (absP - 0.2) / 0.8;
        const signed = progress < 0 ? -easedAbs : easedAbs;

        const col = isMobile ? 0 : (idx % 3) - 1; // -1 (left), 0 (center), +1 (right)
        const rx = -signed * (isMobile ? 7 : 12);
        const ry = isMobile ? 0 : -col * (easedAbs * 11);
        const tz = -easedAbs * (isMobile ? 16 : 42);
        const ty = signed * (col === 0 ? -14 : 10);

        el.style.setProperty('--s-rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--s-ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--s-tz', `${tz.toFixed(2)}px`);
        el.style.setProperty('--s-y', `${ty.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update3DScroll);
      }
    };

    slotRefs.current = slotRefs.current.slice(0, filtered.length);
    update3DScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [category, filtered.length]);

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`);
  };

  const resetCardTilt = (e) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  const modalNode =
    selected &&
    createPortal(
      <div
        className="modal-backdrop"
        onClick={() => setSelected(null)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
          <div className="modal-hero" style={{ background: selected.gradient }}>
            <div className="project-visual-grid" />
            <span className="project-code">
              {selected.code} · {selected.year}
            </span>
            <div
              className="mini-planet"
              style={{
                width: 96,
                height: 96,
                boxShadow: `0 0 54px ${selected.orbitColor}99, inset -18px -14px 26px rgba(3,6,20,0.78)`,
              }}
            />
            <div className="mini-orbit" style={{ width: 170, height: 58 }} />
            <button
              type="button"
              className="modal-close"
              aria-label="Close mission details"
              onClick={() => setSelected(null)}
            >
              <X size={19} />
            </button>
          </div>

          <div className="modal-content">
            <div className="project-meta-line" style={{ marginBottom: 10 }}>
              <span>{selected.category}</span>
              <span>{selected.status}</span>
            </div>
            <h3 id="modal-project-title">{selected.title}</h3>
            <p>{selected.description}</p>

            <ul className="modal-highlights">
              {selected.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} color="#2dd4bf" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="tech-tags">
              {selected.tech.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-shine btn-sm"
              >
                <ExternalLink size={15} />
                Live Demo
              </a>
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <Github size={15} />
                Source Code
              </a>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal variant="up" className="section-header">
          <span className="eyebrow">
            <Rocket size={14} />
            03 // Mission Archive
          </span>
          <h2 className="section-title">Featured Space Missions</h2>
          <p className="section-subtitle">
            Selected web applications, design systems, and experiments launched into production.
            Click any mission card to inspect telemetry details.
          </p>
        </Reveal>

        <Reveal
          variant="up"
          delay={100}
          className="filter-bar"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`filter-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <div className="projects-grid projects-3d-stage" key={category}>
          {filtered.map((project, idx) => (
            <div
              key={project.id}
              className="project-scroll-3d"
              ref={(el) => {
                slotRefs.current[idx] = el;
              }}
            >
              <article
                className="glass-card project-card card-pop-in"
                style={{ '--pop-delay': `${idx * 65}ms` }}
                onMouseMove={handleCardMove}
                onMouseLeave={resetCardTilt}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${project.title}`}
              >
                <div className="project-visual" style={{ background: project.gradient }}>
                  <div className="project-visual-grid" />
                  <span className="project-code">{project.code}</span>
                  <span className="project-status">{project.status}</span>
                  <div
                    className="mini-planet"
                    style={{
                      boxShadow: `0 0 42px ${project.orbitColor}88, inset -14px -10px 22px rgba(3,6,20,0.72)`,
                    }}
                  />
                  <div className="mini-orbit" />
                </div>

                <div className="project-body">
                  <div className="project-meta-line">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="tech-tags">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span>Inspect Mission</span>
                    <ArrowUpRight size={17} className="arrow-nudge" />
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {modalNode}
    </section>
  );
}
