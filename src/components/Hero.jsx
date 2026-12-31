import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import Icon3D from './Icon3D';

export default function Hero({ headline, script, name, tagline }) {
  const canvasRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const ripples = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
      if (ripples.length < 18 && Math.random() > 0.65) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          r: 8,
          alpha: 0.35,
        });
      }
    };
    window.addEventListener('mousemove', onMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.r += 2.2;
        rp.alpha -= 0.008;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const px = (mult) => ({
    transform: `translate3d(${mouse.x * mult}px, ${mouse.y * mult}px, 0)`,
  });

  return (
    <section className="hero" aria-label={`${headline} ${script}`}>
      <canvas ref={canvasRef} className="hero_canvas" />

      {/* Organic Liquid Splash Backdrop */}
      <div className="hero_splash">
        <svg viewBox="0 0 1440 760" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="splashWhite" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
              <stop offset="70%" stopColor="#e8f7ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#b8e7ff" stopOpacity="0.65" />
            </radialGradient>
          </defs>
          <path
            d="M-60 440 C 120 340, 260 210, 420 260 C 560 305, 620 140, 820 180 C 1020 220, 1140 120, 1320 210 C 1420 260, 1480 220, 1520 200 L1520 420 C 1340 460, 1180 540, 980 480 C 780 420, 660 560, 440 500 C 240 445, 110 560, -60 510 Z"
            fill="url(#splashWhite)"
            opacity="0.92"
          />
          <circle cx="290" cy="210" r="24" fill="#ffffff" opacity="0.9" />
          <circle cx="520" cy="185" r="36" fill="#ffffff" opacity="0.92" />
          <circle cx="1160" cy="410" r="20" fill="#ffffff" opacity="0.88" />
        </svg>
      </div>

      {/* Floating 3D Objects matching Milkable's Hero */}
      <div
        className="hero_float_obj"
        style={{ top: '10%', left: '4%', width: 'clamp(110px, 16vw, 230px)', ...px(-24) }}
      >
        <Icon3D type="tv" />
      </div>

      <div
        className="hero_float_obj"
        style={{ top: '8%', right: '14%', width: 'clamp(110px, 15vw, 210px)', ...px(22) }}
      >
        <Icon3D type="glasses" />
      </div>

      <div
        className="hero_float_obj"
        style={{ bottom: '12%', left: '8%', width: 'clamp(70px, 9vw, 130px)', ...px(-18) }}
      >
        <Icon3D type="cursor" />
      </div>

      <div
        className="hero_float_obj"
        style={{ bottom: '10%', left: '22%', width: 'clamp(130px, 18vw, 260px)', ...px(16) }}
      >
        <Icon3D type="keyboard" />
      </div>

      <div
        className="hero_float_obj"
        style={{ bottom: '10%', right: '11%', width: 'clamp(120px, 17vw, 240px)', ...px(-26) }}
      >
        <Icon3D type="camera" />
      </div>

      <div
        className="hero_float_obj"
        style={{ top: '44%', right: '3%', width: 'clamp(70px, 8vw, 120px)', ...px(20) }}
      >
        <Icon3D type="spark" />
      </div>

      {/* Center 3D Chrome Display Headline */}
      <div className="hero_center" style={px(8)}>
        <h1 className="hero_chrome_text">{headline}</h1>
        <div className="hero_lime_script">{script}</div>
        <div className="hero_sub_pill">
          <span>{name}</span>
          <span style={{ color: 'var(--cyan)' }}>·</span>
          <span>{tagline}</span>
        </div>
      </div>

      <a href="#intro" className="hero_down" aria-label="Scroll to introduction">
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
