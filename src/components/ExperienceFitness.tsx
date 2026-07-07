import { useState } from 'react';

const programs = [
  {
    title: 'Endurance Evolution',
    subtitle: '8-Week Program',
    desc: 'Build unstoppable cardiovascular endurance through progressive interval training, zone training, and stamina drills.',
    icon: '🏃',
    weeks: 8,
    sessions: 5,
    level: 'Intermediate',
    img: 'https://images.pexels.com/photos/35285560/pexels-photo-35285560.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    tag: 'Cardio',
    tagColor: '#00c8ff',
  },
  {
    title: 'Speed Surge',
    subtitle: '6-Week Program',
    desc: 'Explosive speed and agility training combining plyometrics, sprint drills, and reactive strength conditioning.',
    icon: '⚡',
    weeks: 6,
    sessions: 4,
    level: 'Advanced',
    img: 'https://images.pexels.com/photos/5929232/pexels-photo-5929232.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
    tag: 'Power',
    tagColor: '#c8f000',
  },
];

const ExperienceFitness = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="experience" className="py-24 relative" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Featured Programs</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Experience<br />
            Fitness Like Never Before
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Transform the Way You Train. Expert-Designed Workouts. Expert Guides Are State-Of-The-Art Facilities.
          </p>
        </div>

        {/* Programs */}
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((prog, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              className="program-card"
              style={{
                cursor: 'pointer',
                borderColor: active === i ? '#c8f000' : 'rgba(255,255,255,0.07)',
                transition: 'border-color 0.2s',
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                <img
                  src={prog.img}
                  alt={prog.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', transition: 'transform 0.4s' }}
                  onMouseOver={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'}
                  onMouseOut={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #141414 0%, transparent 50%)' }} />
                {/* Tag */}
                <div style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  background: prog.tagColor,
                  color: '#000',
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: 6,
                }}>
                  {prog.tag}
                </div>
                {/* Level badge */}
                <div className="stat-badge absolute" style={{ top: 12, right: 12, padding: '4px 12px' }}>
                  <span style={{ fontSize: 11, fontWeight: 600 }}>{prog.level}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px 28px' }}>
                <div style={{ fontSize: 12, color: prog.tagColor, fontWeight: 700, marginBottom: 6, letterSpacing: '0.08em' }}>{prog.subtitle}</div>
                <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12, letterSpacing: '-0.02em' }}>{prog.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{prog.desc}</p>

                {/* Stats row */}
                <div className="flex items-center gap-6 mb-6">
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: prog.tagColor }}>{prog.weeks}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Weeks</div>
                  </div>
                  <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.1)' }} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: prog.tagColor }}>{prog.sessions}x</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Per Week</div>
                  </div>
                  <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.1)' }} />
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 900, color: prog.tagColor }}>4.8★</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Rating</div>
                  </div>
                </div>

                <button
                  className="lime-btn"
                  style={{
                    fontSize: 14,
                    padding: '11px 24px',
                    background: active === i ? '#c8f000' : 'transparent',
                    color: active === i ? '#000' : 'rgba(255,255,255,0.7)',
                    border: active === i ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  }}
                >
                  {active === i ? 'Get Started →' : 'Learn More'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div
          style={{
            marginTop: 48,
            borderRadius: 20,
            overflow: 'hidden',
            background: 'linear-gradient(135deg, #1a2a00, #0a1800)',
            border: '1px solid rgba(200,240,0,0.2)',
            padding: '40px 48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h3 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
              Ready to Start Your{' '}
              <span style={{ color: '#c8f000' }}>Transformation?</span>
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
              Join 12,000+ members who transformed their bodies with FitFusion
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="lime-btn" style={{ fontSize: 15, padding: '14px 32px' }}>
              Start Free Trial →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceFitness;
