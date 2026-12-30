import React, { useEffect, useRef } from 'react';

const STAR_COLORS = ['#ffffff', '#dbeafe', '#bae6fd', '#e9d5ff', '#fef3c7'];

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const mouse = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      rawX: -9999,
      rawY: -9999,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = Math.min(185, Math.floor((width * height) / 7600));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
      r: Math.random() * 1.65 + 0.35,
      depth: Math.random() * 0.8 + 0.2,
      alpha: Math.random() * 0.72 + 0.25,
      twinkleSpeed: Math.random() * 0.024 + 0.006,
      phase: Math.random() * Math.PI * 2,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    const meteors = [];
    let meteorTimer = 110;

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.85 + width * 0.15;
      const startY = Math.random() * height * 0.36;
      meteors.push({
        x: startX,
        y: startY,
        vx: -(Math.random() * 6.5 + 7.5),
        vy: Math.random() * 3.5 + 3.2,
        len: Math.random() * 90 + 80,
        life: 1,
      });
    };

    const handleMouseMove = (e) => {
      mouse.targetX = (e.clientX / width - 0.5) * 26;
      mouse.targetY = (e.clientY / height - 0.5) * 26;
      mouse.rawX = e.clientX;
      mouse.rawY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let frame = 0;
    const nearStars = [];
    const linkRadius = 155;

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      nearStars.length = 0;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.x = (s.x + s.vx + width) % width;
        s.y = (s.y + s.vy + height) % height;

        const px = (s.x - mouse.x * s.depth + width) % width;
        const py = (s.y - mouse.y * s.depth + height) % height;
        const twinkle = 0.62 + 0.38 * Math.sin(frame * s.twinkleSpeed + s.phase);

        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.48) {
          ctx.globalAlpha = s.alpha * twinkle * 0.28;
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3.2, 0, Math.PI * 2);
          ctx.fill();

          // Subtle 4-point star flare
          if (twinkle > 0.88) {
            ctx.globalAlpha = s.alpha * (twinkle - 0.72) * 1.4;
            ctx.strokeStyle = s.color;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(px - 6, py);
            ctx.lineTo(px + 6, py);
            ctx.moveTo(px, py - 6);
            ctx.lineTo(px, py + 6);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = px - mouse.rawX;
          const dy = py - mouse.rawY;
          if (dx * dx + dy * dy < linkRadius * linkRadius) {
            nearStars.push({ x: px, y: py, d: Math.sqrt(dx * dx + dy * dy) });
          }
        }
      }

      // Interactive constellation lines near cursor
      if (nearStars.length > 0) {
        ctx.lineWidth = 0.9;
        for (let i = 0; i < nearStars.length; i += 1) {
          const a = nearStars[i];
          const cursorAlpha = (1 - a.d / linkRadius) * 0.34;
          ctx.globalAlpha = cursorAlpha;
          ctx.strokeStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.rawX, mouse.rawY);
          ctx.stroke();

          for (let j = i + 1; j < nearStars.length; j += 1) {
            const b = nearStars[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 105) {
              ctx.globalAlpha = (1 - dist / 105) * 0.24;
              ctx.strokeStyle = '#a78bfa';
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      meteorTimer += 1;
      if (meteorTimer > 175 && Math.random() < 0.04) {
        spawnMeteor();
        meteorTimer = 0;
      }

      for (let i = meteors.length - 1; i >= 0; i -= 1) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.017;

        if (m.life <= 0 || m.x < -150 || m.y > height + 150) {
          meteors.splice(i, 1);
          continue;
        }

        const tailX = m.x - m.vx * (m.len / 10);
        const tailY = m.y - m.vy * (m.len / 10);
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.life})`);
        grad.addColorStop(0.28, `rgba(56, 189, 248, ${m.life * 0.72})`);
        grad.addColorStop(1, 'rgba(139, 92, 246, 0)');

        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright meteor head glow
        ctx.globalAlpha = m.life;
        ctx.fillStyle = '#e0f2fe';
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div className="nebula-layer" aria-hidden="true">
        <div className="nebula-blob blob-1" />
        <div className="nebula-blob blob-2" />
        <div className="nebula-blob blob-3" />
      </div>
      <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />
    </>
  );
}
