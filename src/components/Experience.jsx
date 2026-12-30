import React, { useEffect, useRef } from 'react';
import { History } from 'lucide-react';
import { FLIGHT_LOG } from '../data/portfolioData';
import Reveal, { useInView } from './Reveal';

export default function Experience() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [lineRef, lineVisible] = useInView({ threshold: 0.12 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const isMobile = window.innerWidth <= 860;
      const maxShift = isMobile ? 12 : 26;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // -1 (below viewport center) to +1 (above viewport center)
        const progress = Math.max(-1, Math.min(1, (vh * 0.52 - (rect.top + rect.height / 2)) / (vh * 0.72)));
        // Alternating direction: left items move left/right, right items mirror
        const direction = idx % 2 === 0 ? -1 : 1;
        const shiftX = Math.sin(progress * Math.PI * 0.5) * maxShift * direction;
        el.style.setProperty('--drift-x', `${shiftX.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="experience" className="section" ref={sectionRef}>
      <div className="container">
        <Reveal variant="up" className="section-header centered">
          <span className="eyebrow">
            <History size={14} />
            04 // Flight Log
          </span>
          <h2 className="section-title">Career Trajectory</h2>
          <p className="section-subtitle">
            Key milestones, teams, and engineering roles across my journey through the tech cosmos.
          </p>
        </Reveal>

        <div className={`timeline timeline-alt ${lineVisible ? 'line-drawn' : ''}`} ref={lineRef}>
          {FLIGHT_LOG.map((entry, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={entry.period}
                className={`timeline-row ${isLeft ? 'is-left' : 'is-right'}`}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div
                  className="timeline-drift"
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                >
                  <Reveal
                    as="article"
                    variant={isLeft ? 'left' : 'right'}
                    delay={idx * 120}
                    className="glass-card timeline-item"
                  >
                    <span className="timeline-arm" aria-hidden="true" />
                    <div className="timeline-head">
                      <h3 className="timeline-role">{entry.role}</h3>
                      <span className="timeline-period">{entry.period}</span>
                    </div>
                    <div className="timeline-company">
                      {entry.company} · {entry.location}
                    </div>
                    <p className="timeline-summary">{entry.summary}</p>
                    <div className="tech-tags" style={{ marginBottom: 0 }}>
                      {entry.tags.map((tag) => (
                        <span key={tag} className="tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
