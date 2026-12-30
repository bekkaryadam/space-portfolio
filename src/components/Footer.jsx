import React, { useEffect, useState } from 'react';
import { ArrowUp, Orbit } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const [utcTime, setUtcTime] = useState(() => new Date().toISOString().slice(11, 19));

  useEffect(() => {
    const timer = setInterval(() => {
      setUtcTime(new Date().toISOString().slice(11, 19));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <Orbit size={17} color="#38bdf8" />
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · Built with React &amp; Stardust
          </span>
        </div>

        <span className="footer-clock">MISSION CLOCK // {utcTime} UTC</span>

        <a href="#home" className="btn btn-ghost btn-sm">
          <ArrowUp size={15} />
          Back to Orbit
        </a>
      </div>
    </footer>
  );
}
