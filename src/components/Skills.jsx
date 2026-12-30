import React, { useEffect, useRef } from 'react';
import { Radar } from 'lucide-react';
import { SKILL_CLUSTERS } from '../data/portfolioData';
import Reveal, { useInView } from './Reveal';

function SkillClusterCard({ cluster, index }) {
  const [barRef, barsVisible] = useInView({ threshold: 0.15 });

  return (
    <Reveal
      as="article"
      variant={index % 2 === 0 ? 'left' : 'right'}
      delay={index * 100}
      className="glass-card skill-cluster skill-zero-g"
      style={{
        '--cluster-accent': cluster.accent,
        '--float-delay': `${index * -1.4}s`,
      }}
    >
      <span className="skill-card-beam" aria-hidden="true" />
      <span className="skill-corner-star s1" aria-hidden="true" />
      <span className="skill-corner-star s2" aria-hidden="true" />

      <div className="cluster-head">
        <div className="cluster-sector-row">
          <span className="cluster-sector-dot" style={{ backgroundColor: cluster.accent }} />
          <span className="cluster-sector" style={{ color: cluster.accent }}>
            {cluster.sector}
          </span>
        </div>
        <h3 className="cluster-title">{cluster.title}</h3>
        <p className="cluster-desc">{cluster.description}</p>
      </div>

      <div className="skill-list" ref={barRef}>
        {cluster.skills.map((skill, sIdx) => (
          <div key={skill.name} className="skill-row">
            <div className="skill-meta">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-pct">{skill.level}%</span>
            </div>
            <div className="skill-bar-track">
              <div
                className="skill-bar-fill propulsion-bar"
                style={{
                  width: barsVisible ? `${skill.level}%` : '0%',
                  transitionDelay: `${sIdx * 85}ms`,
                  background: `linear-gradient(90deg, ${cluster.accent}55, ${cluster.accent})`,
                  color: `${cluster.accent}aa`,
                }}
              >
                <span
                  className="thruster-tip"
                  style={{
                    backgroundColor: '#ffffff',
                    boxShadow: `0 0 10px 3px ${cluster.accent}`,
                  }}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default function Skills() {
  const backdropRef = useRef(null);

  // Subtle scroll-linked rotation for the cosmic orbital backdrop behind skills
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateOrbit = () => {
      rafId = null;
      const el = backdropRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (vh * 0.5 - (rect.top + rect.height * 0.5)) / vh;
      el.style.setProperty('--orbit-scroll-rot', `${(progress * 26).toFixed(2)}deg`);
      el.style.setProperty('--orbit-scroll-y', `${(progress * -28).toFixed(2)}px`);
    };

    const onScroll = () => {
      if (rafId === null) rafId = requestAnimationFrame(updateOrbit);
    };

    updateOrbit();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="skills" className="section skills-space-section">
      {/* Ambient Space Orbital System Backdrop */}
      <div className="skills-space-backdrop" ref={backdropRef} aria-hidden="true">
        <div className="skills-orbit orbit-a">
          <span className="skills-moon m-cyan" />
          <span className="skills-moon m-pink" />
        </div>
        <div className="skills-orbit orbit-b">
          <span className="skills-moon m-violet" />
          <span className="skills-moon m-teal" />
        </div>
        <span className="skills-nebula-glow" />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <Reveal variant="up" className="section-header centered">
          <span className="eyebrow">
            <Radar size={14} className="spin-sparkle" />
            02 // Tech Constellation
          </span>
          <h2 className="section-title">Systems &amp; Propulsion Stack</h2>
          <p className="section-subtitle">
            The modern languages, frameworks, and orbital infrastructure tools powering every build.
          </p>
        </Reveal>

        <div className="skills-grid">
          {SKILL_CLUSTERS.map((cluster, idx) => (
            <SkillClusterCard key={cluster.id} cluster={cluster} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
