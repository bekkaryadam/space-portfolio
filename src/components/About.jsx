import React from 'react';
import { Compass } from 'lucide-react';
import { PROFILE, STATS } from '../data/portfolioData';
import adamPhoto from '../assets/adam.jpg';
import Reveal from './Reveal';
import AnimatedCounter from './AnimatedCounter';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal variant="up" className="section-header">
          <span className="eyebrow">
            <Compass size={14} />
            01 // Mission Control
          </span>
          <h2 className="section-title">Charting Ideas Into Reality</h2>
          <p className="section-subtitle">
            Combining clean engineering discipline with cosmic visual craft to ship web applications
            that stand out across the browser universe.
          </p>
        </Reveal>

        <div className="about-grid">
          <Reveal as="article" variant="left" delay={80} className="glass-card about-card">
            <div className="commander-badge">
              <div className="commander-avatar">
                <img src={adamPhoto} alt={`${PROFILE.name} avatar`} />
              </div>
              <div>
                <div className="commander-name">{PROFILE.name}</div>
                <div className="commander-role">{PROFILE.role}</div>
              </div>
            </div>

            {PROFILE.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="coordinates-box">
              <div className="coord-item">
                <span className="coord-label">Commander</span>
                <span className="coord-value">{PROFILE.name}</span>
              </div>
              <div className="coord-item">
                <span className="coord-label">Base Station</span>
                <span className="coord-value">{PROFILE.location.split(' · ')[0]}</span>
              </div>
              <div className="coord-item">
                <span className="coord-label">Specialization</span>
                <span className="coord-value">Full-Stack &amp; Graphic Design</span>
              </div>
              <div className="coord-item">
                <span className="coord-label">Status</span>
                <span className="coord-value" style={{ color: '#5eead4' }}>
                  Open to Collaborations
                </span>
              </div>
            </div>
          </Reveal>

          <div className="stats-grid">
            {STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                variant="zoom"
                delay={140 + idx * 90}
                className="glass-card stat-card"
              >
                <div>
                  <div className="stat-value">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </div>
                <div className="stat-detail">{stat.detail}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
