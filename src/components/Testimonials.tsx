import { useState } from 'react';

const testimonials = [
  {
    name: 'James S.',
    role: 'Lost 28 lbs in 10 weeks',
    text: 'I Have Never Been As Consistent In My Fitness Routine As Since Joining FitFusion. The Trainers Actually Care About Your Progress And The Personalized Programs Changed Everything For Me.',
    rating: 5,
    img: 'https://images.pexels.com/photos/8874355/pexels-photo-8874355.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200',
    tag: 'Weight Loss',
  },
  {
    name: 'Maria D.',
    role: 'Gained 12 lbs of muscle',
    text: 'The Strength Program At FitFusion Is Unlike Anything I Have Experienced Before. Blake Hunter Is An Incredible Coach. My Numbers Are Up And My Confidence Through The Roof!',
    rating: 5,
    img: 'https://images.pexels.com/photos/5310779/pexels-photo-5310779.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200',
    tag: 'Strength',
  },
  {
    name: 'Trevor K.',
    role: 'Completed first marathon',
    text: 'I Went From Not Being Able To Run A Mile To Completing My First Marathon In Just 6 Months Using FitFusion\'s Endurance Program. The Results Speak For Themselves.',
    rating: 5,
    img: 'https://images.pexels.com/photos/8875316/pexels-photo-8875316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200',
    tag: 'Endurance',
  },
];

const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => setActiveIdx(p => (p + 1) % testimonials.length);
  const prev = () => setActiveIdx(p => (p - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[activeIdx];

  return (
    <section id="testimonials" className="py-24 relative" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Success Stories</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Your Success<br />
            Stories, Our Inspiration
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 500, margin: '0 auto' }}>
            The Results Have Turned Out To Be Far Better Than We Ever Imagined. Your Transformations Inspire Each And Every One Of Us.
          </p>
        </div>

        {/* Main testimonial */}
        <div style={{ display: 'grid', gap: 32, alignItems: 'center', marginBottom: 32 }} className="grid md:grid-cols-[1fr_1.4fr]">
          {/* Left: featured image + quotes mini */}
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 20, overflow: 'hidden', height: 440, position: 'relative' }}>
              <img
                src={current.img}
                alt={current.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }} />
              {/* Name at bottom */}
              <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                <div style={{ fontSize: 18, fontWeight: 800 }}>{current.name}</div>
                <div style={{ fontSize: 12, color: '#c8f000', fontWeight: 600, marginTop: 2 }}>{current.role}</div>
              </div>
              {/* Tag */}
              <div style={{
                position: 'absolute',
                top: 14,
                left: 14,
                background: '#c8f000',
                color: '#000',
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: 6,
              }}>
                {current.tag}
              </div>
            </div>
          </div>

          {/* Right: testimonial text */}
          <div>
            {/* Quote icon */}
            <div style={{ fontSize: 64, color: '#c8f000', lineHeight: 1, marginBottom: 8, fontFamily: 'serif' }}>"</div>

            <p style={{ fontSize: 20, lineHeight: 1.7, fontWeight: 500, color: 'rgba(255,255,255,0.85)', marginBottom: 32, fontStyle: 'italic' }}>
              {current.text}
            </p>

            {/* Stars */}
            <div className="flex items-center gap-1 mb-8">
              {[1,2,3,4,5].map(s => (
                <span key={s} style={{ color: s <= current.rating ? '#c8f000' : 'rgba(255,255,255,0.2)', fontSize: 20 }}>★</span>
              ))}
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginLeft: 8 }}>5.0 / 5.0</span>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4">
              <button
                onClick={prev}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: '#1a1a1a',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.background = '#c8f000'; (e.currentTarget as HTMLButtonElement).style.color = '#000'; }}
                onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.background = '#1a1a1a'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
              >
                ←
              </button>
              <button
                onClick={next}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: '#c8f000',
                  border: 'none',
                  color: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontWeight: 700,
                  transition: 'all 0.2s',
                }}
              >
                →
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2 ml-4">
                {testimonials.map((_, i) => (
                  <span
                    key={i}
                    className={`swiper-dot ${activeIdx === i ? 'active' : ''}`}
                    onClick={() => setActiveIdx(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom mini testimonial cards */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {testimonials.map((t, i) => (
            <div
              key={i}
              onClick={() => setActiveIdx(i)}
              style={{
                background: '#141414',
                border: `1px solid ${activeIdx === i ? '#c8f000' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 14,
                padding: '18px 20px',
                cursor: 'pointer',
                transition: 'border-color 0.2s',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={t.img}
                  alt={t.name}
                  style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 11, color: '#c8f000', fontWeight: 600 }}>{t.role}</div>
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 12, color: '#c8f000', fontWeight: 800 }}>
                  {'★'.repeat(t.rating)}
                </div>
              </div>
              <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                {t.text.slice(0, 90)}...
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
