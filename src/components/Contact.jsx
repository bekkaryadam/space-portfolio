import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Radio,
  Send,
  Twitter,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [copied, setCopied] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const infoScrollRef = useRef(null);
  const formScrollRef = useRef(null);

  // Scroll-driven 3D docking motion that locks flat & crisp when in view
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = null;

    const updateContact3D = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const isMobile = window.innerWidth <= 920;

      const panels = [
        { el: infoScrollRef.current, dir: -1 },
        { el: formScrollRef.current, dir: 1 },
      ];

      panels.forEach(({ el, dir }) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height * 0.5;
        const raw = (vh * 0.52 - centerY) / (vh * 0.8);
        const progress = Math.max(-1, Math.min(1, raw));

        // Dead-zone near center so panels settle completely flat & clickable
        const absP = Math.abs(progress);
        const eased = absP <= 0.28 ? 0 : (absP - 0.28) / 0.72;
        const signed = progress < 0 ? -eased : eased;

        const ry = isMobile || isFocused ? 0 : -dir * eased * 14;
        const rx = isFocused ? 0 : -signed * (isMobile ? 4 : 8);
        const tx = isMobile || isFocused ? 0 : dir * eased * 24;
        const tz = isFocused ? 0 : -eased * (isMobile ? 16 : 36);

        el.style.setProperty('--c-rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--c-ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--c-tx', `${tx.toFixed(2)}px`);
        el.style.setProperty('--c-tz', `${tz.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateContact3D);
      }
    };

    updateContact3D();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isFocused]);

  const handlePanelTilt = (e) => {
    if (isFocused) return;
    if (e.target.closest('input, textarea, button, a, label')) {
      e.currentTarget.style.setProperty('--tilt-x', '0deg');
      e.currentTarget.style.setProperty('--tilt-y', '0deg');
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.setProperty('--tilt-x', `${(-y * 5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
  };

  const resetPanelTilt = (e) => {
    e.currentTarget.style.setProperty('--tilt-x', '0deg');
    e.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 900);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal variant="up" className="section-header centered">
          <span className="eyebrow">
            <Radio size={14} />
            05 // Subspace Comms
          </span>
          <h2 className="section-title">Open a Transmission Channel</h2>
          <p className="section-subtitle">
            Have a mission in mind, a freelance brief, or a full-time role? Drop a signal and
            I&apos;ll respond within 24 hours.
          </p>
        </Reveal>

        <div className="contact-grid contact-3d-stage">
          <div className="contact-scroll-3d" ref={infoScrollRef}>
            <aside
              className="glass-card contact-info contact-card-3d"
              onMouseMove={handlePanelTilt}
              onMouseLeave={resetPanelTilt}
            >
              {/* 3D tilted holographic subspace signal dish (non-blocking) */}
              <div className="comms-radar-3d" aria-hidden="true">
                <span className="radar-ring r1" />
                <span className="radar-ring r2" />
                <span className="radar-ring r3" />
                <span className="radar-core" />
              </div>

              <div className="contact-content-layer">
                <h3 style={{ marginBottom: 10 }}>Ready for Liftoff?</h3>
                <p>
                  Whether you need a sleek React portfolio, a scalable SaaS dashboard, or an
                  interactive product launch, let&apos;s build something unforgettable together.
                </p>
              </div>

              <div className="email-copy-box contact-content-layer">
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  style={{ flexShrink: 0 }}
                >
                  {copied ? <Check size={16} color="#2dd4bf" /> : <Copy size={16} />}
                </button>
              </div>

              <div className="contact-content-layer">
                <div className="coord-label" style={{ marginBottom: 12 }}>
                  Connect Across Orbit
                </div>
                <div className="hero-socials">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href={PROFILE.socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-btn"
                    aria-label="Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <div className="contact-scroll-3d" ref={formScrollRef}>
            <form
              className={`glass-card contact-form contact-card-3d ${
                status === 'sending' ? 'is-launching' : ''
              }`}
              onMouseMove={handlePanelTilt}
              onMouseLeave={resetPanelTilt}
              onFocus={() => setIsFocused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsFocused(false);
                }
              }}
              onSubmit={handleSubmit}
            >
              <div className="form-row contact-content-layer">
                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Commander Alex"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="alex@galaxy.io"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field contact-content-layer">
                <label htmlFor="subject">Mission Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="New React Web App"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="field contact-content-layer">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Tell me about your timeline, goals, and vision..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {status === 'sent' && (
                <div className="transmission-success contact-content-layer" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                  <span>
                    Transmission received! Demo form submitted — connect Formspree or EmailJS to
                    receive real emails.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-shine contact-submit-btn contact-content-layer"
                disabled={status === 'sending'}
              >
                <Send size={17} className={status === 'sending' ? 'send-launch' : ''} />
                {status === 'sending' ? 'Transmitting Signal...' : 'Send Transmission'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
