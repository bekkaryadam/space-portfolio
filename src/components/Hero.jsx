import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  Code2,
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Twitter,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import adamPhoto from '../assets/adam.jpg';

const ROLE_PHRASES = [
  PROFILE.role,
  'Developer Web Full Stack',
  'Graphic Design & Brand Identity',
  'React & Creative UI Motion Builder',
];

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = ROLE_PHRASES[roleIdx];
    let timer;

    if (!deleting && typed.length < phrase.length) {
      timer = setTimeout(() => setTyped(phrase.slice(0, typed.length + 1)), 42);
    } else if (!deleting && typed.length === phrase.length) {
      timer = setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && typed.length > 0) {
      timer = setTimeout(() => setTyped(phrase.slice(0, typed.length - 1)), 22);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLE_PHRASES.length);
    }

    return () => clearTimeout(timer);
  }, [typed, deleting, roleIdx]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    setTilt({ x: rx, y: ry });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill hero-anim" style={{ '--anim-delay': '80ms' }}>
            <span className="pulse-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-title hero-anim" style={{ '--anim-delay': '180ms' }}>
            Hi, I&apos;m <span className="gradient-text shimmer-text">{PROFILE.shortName}</span>.
            <br />
            Developer Web Full Stack
            <br />
            Graphic Designer.
          </h1>

          <div className="hero-role hero-anim" style={{ '--anim-delay': '290ms' }}>
            <Sparkles size={16} className="spin-sparkle" />
            <span>
              {typed}
              <span className="type-cursor" aria-hidden="true">|</span>
            </span>
          </div>

          <p className="hero-tagline hero-anim" style={{ '--anim-delay': '380ms' }}>
            {PROFILE.tagline}
          </p>

          <div className="hero-cta hero-anim" style={{ '--anim-delay': '470ms' }}>
            <a href="#projects" className="btn btn-primary btn-shine">
              <Rocket size={18} />
              Explore Missions
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={18} />
              Send Transmission
            </a>
          </div>

          <div className="hero-meta hero-anim" style={{ '--anim-delay': '560ms' }}>
            <span className="hero-meta-item">
              <MapPin size={15} />
              {PROFILE.location}
            </span>
            <div className="hero-socials">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={PROFILE.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Twitter"
              >
                <Twitter size={17} />
              </a>
            </div>
          </div>
        </div>

        <div
          className="orbital-stage hero-anim-stage"
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="orbit-ring ring-outer" aria-hidden="true">
            <span className="orbit-node" />
            <span className="orbit-node violet" />
          </div>
          <div className="orbit-ring ring-mid" aria-hidden="true">
            <span className="orbit-node amber" />
          </div>
          <div className="orbit-ring ring-pulse" aria-hidden="true" />

          <div className="planet-wrapper">
            <div className="planet-halo" aria-hidden="true" />

            <svg
              className="planet-ring-svg planet-ring-back"
              viewBox="0 0 400 200"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ringGradBack" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="35%" stopColor="#a78bfa" stopOpacity="0.65" />
                  <stop offset="70%" stopColor="#38bdf8" stopOpacity="0.58" />
                  <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.18" />
                </linearGradient>
              </defs>
              <path
                d="M 28 100 A 172 52 0 0 1 372 100"
                stroke="url(#ringGradBack)"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M 50 100 A 150 42 0 0 1 350 100"
                stroke="#e0f2fe"
                strokeOpacity="0.3"
                strokeWidth="2.5"
              />
            </svg>

            <div className="hero-avatar-frame">
              <div className="hero-avatar-spin" aria-hidden="true" />
              <div className="hero-avatar-inner">
                <img
                  src={adamPhoto}
                  alt={`${PROFILE.name} portrait`}
                  className="hero-avatar-img"
                />
                <div className="hero-avatar-vignette" aria-hidden="true" />
              </div>
            </div>

            <svg
              className="planet-ring-svg planet-ring-front"
              viewBox="0 0 400 200"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ringGradFront" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                  <stop offset="30%" stopColor="#e0f2fe" stopOpacity="0.9" />
                  <stop offset="65%" stopColor="#a78bfa" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <path
                d="M 28 100 A 172 52 0 0 0 372 100"
                stroke="url(#ringGradFront)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 50 100 A 150 42 0 0 0 350 100"
                stroke="#f0f9ff"
                strokeOpacity="0.45"
                strokeWidth="2"
                className="ring-dash"
              />
            </svg>
          </div>

          <div className="floating-badge b-top">
            <Code2 size={15} color="#38bdf8" />
            <span>React · TypeScript</span>
          </div>
          <div className="floating-badge b-bottom">
            <Cpu size={15} color="#a78bfa" />
            <span>60 FPS Interfaces</span>
          </div>
          <div className="floating-badge b-right">
            <Sparkles size={14} color="#2dd4bf" />
            <span>Graphic Design</span>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <ArrowDown size={14} className="bounce-down" />
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
