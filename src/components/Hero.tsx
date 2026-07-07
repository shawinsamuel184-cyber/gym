import { useState, useEffect } from 'react';

const Hero = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev < 12) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: '#0a0a0a' }}
    >
      {/* Background hero image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/32085171/pexels-photo-32085171.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
          alt="Hero Athlete"
          className="absolute right-0 top-0 h-full object-cover object-top"
          style={{ width: '55%', filter: 'contrast(1.1) brightness(0.85)' }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #0a0a0a 45%, rgba(10,10,10,0.6) 70%, rgba(10,10,10,0.1) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0a0a0a 0%, transparent 40%)' }} />
      </div>

      {/* Side labels */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 hidden lg:flex">
        <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '0.2em', fontWeight: 600 }}>PREV</span>
        <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,0.15)' }} />
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-10 hidden lg:flex">
        <span style={{ writingMode: 'vertical-rl', color: 'rgba(255,255,255,0.3)', fontSize: 11, letterSpacing: '0.2em', fontWeight: 600 }}>NEXT</span>
        <div style={{ width: 1, height: 60, background: 'rgba(255,255,255,0.15)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <div style={{ width: 32, height: 2, background: '#c8f000', borderRadius: 1 }} />
            <span style={{ color: '#c8f000', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              Elite Fitness Experience
            </span>
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(46px, 7vw, 84px)', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-0.04em', marginBottom: 24 }}>
            Sculpt{' '}
            <span style={{ color: '#c8f000' }}>Y</span>
            <span style={{ WebkitTextStroke: '2px rgba(255,255,255,0.35)', color: 'transparent' }}>our</span>{' '}
            Body,<br />
            Elevate{' '}
            <span style={{ color: '#c8f000' }}>Y</span>
            <span style={{ WebkitTextStroke: '2px rgba(255,255,255,0.35)', color: 'transparent' }}>our</span>{' '}
            Spirit
          </h1>

          {/* Description */}
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, lineHeight: 1.7, maxWidth: 480, marginBottom: 40 }}>
            Join the most advanced fitness platform. Expert-led training, personalized programs, and a community that pushes you beyond limits.
          </p>

          {/* CTA Row */}
          <div className="flex items-center gap-4 flex-wrap">
            <button className="lime-btn" style={{ fontSize: 15, padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => scrollTo('programs')}>
              Let's Start
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="outline-btn" style={{ fontSize: 15, padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 8 }} onClick={() => scrollTo('programs')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Intro
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex items-center gap-6 mt-12 flex-wrap">
            <div className="stat-badge">
              <div style={{ fontSize: 26, fontWeight: 900, color: '#c8f000', lineHeight: 1 }}>{count}k+</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Happy Clients</div>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1 }}>98%</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Success Rate</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div>
                <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1 }}>50+</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Expert Trainers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating badges */}
        <div className="absolute hidden lg:flex flex-col gap-3" style={{ right: '18%', top: '30%' }}>
          <div className="stat-badge text-center" style={{ padding: '10px 16px', minWidth: 90 }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: '#c8f000' }}>4.9</div>
            <div className="flex justify-center gap-0.5 my-1">
              {[1,2,3,4,5].map(i => <span key={i} style={{ color: '#c8f000', fontSize: 10 }}>★</span>)}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>Rating</div>
          </div>
        </div>

        <div className="absolute hidden lg:flex" style={{ right: '8%', bottom: '30%' }}>
          <div className="stat-badge" style={{ padding: '10px 18px' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Daily Workout</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#c8f000' }}>70 Cal</div>
            <div className="progress-bar mt-2" style={{ width: 80 }}>
              <div className="progress-fill" style={{ width: '70%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Brand logos bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10" style={{ background: 'rgba(0,0,0,0.5)', borderTop: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)' }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between gap-8 overflow-x-auto scrollbar-hide">
          {/* Under Armour */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 120 30" fill="white">
              <text y="22" fontSize="16" fontWeight="800" fontFamily="Arial">UNDER ARMOUR</text>
            </svg>
          </div>
          {/* Reebok */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 80 30" fill="white">
              <text y="22" fontSize="16" fontWeight="800" fontFamily="Arial">REEBOK</text>
            </svg>
          </div>
          {/* Adidas */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 80 30" fill="white">
              <text y="22" fontSize="16" fontWeight="800" fontFamily="Arial">adidas</text>
            </svg>
          </div>
          {/* Puma */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 70 30" fill="white">
              <text y="22" fontSize="16" fontWeight="800" fontFamily="Arial">PUMA</text>
            </svg>
          </div>
          {/* The North Face */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 140 30" fill="white">
              <text y="22" fontSize="14" fontWeight="800" fontFamily="Arial">THE NORTH FACE</text>
            </svg>
          </div>
          {/* Nike */}
          <div style={{ opacity: 0.45, flexShrink: 0 }}>
            <svg height="20" viewBox="0 0 60 30" fill="white">
              <text y="22" fontSize="16" fontWeight="800" fontFamily="Arial">NIKE</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
