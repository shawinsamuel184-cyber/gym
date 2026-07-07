import { useState } from 'react';

const tabs = [
  {
    icon: '🏃',
    title: 'Cardio Training',
    desc: 'High-energy cardio routines designed to torch fat and boost cardiovascular endurance to the max.',
    features: ['HIIT intervals', 'Zone 2 cardio', 'Sprint programs', 'Endurance builds'],
    img: 'https://images.pexels.com/photos/35285560/pexels-photo-35285560.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
  {
    icon: '💪',
    title: 'Strength Build',
    desc: 'Progressive overload programs engineered to pack on lean muscle and build raw functional strength.',
    features: ['Compound lifts', 'Progressive overload', 'Muscle splits', 'Power training'],
    img: 'https://images.pexels.com/photos/28805366/pexels-photo-28805366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    active: true,
  },
  {
    icon: '🔥',
    title: 'Fat Loss',
    desc: 'Science-backed fat-burning protocols combining nutrition strategies and targeted exercise techniques.',
    features: ['Caloric deficit plans', 'Metabolic training', 'Body recomposition', 'Diet tracking'],
    img: 'https://images.pexels.com/photos/5929232/pexels-photo-5929232.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    icon: '⚡',
    title: 'HIIT Workouts',
    desc: 'Explosive high-intensity interval training for maximum calorie burn and metabolic acceleration.',
    features: ['Tabata rounds', 'Circuit training', 'Plyometrics', 'Core conditioning'],
    img: 'https://images.pexels.com/photos/8875316/pexels-photo-8875316.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
];

const WhatSetsUsApart = () => {
  const [activeTab, setActiveTab] = useState(1);
  const [dots, setDots] = useState(1);

  const handleTab = (i: number) => {
    setActiveTab(i);
    setDots(i);
  };

  const current = tabs[activeTab];

  return (
    <section id="programs" className="py-24 relative" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Our Programs</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Discover<br />
            What Sets Us Apart
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 500, margin: '0 auto' }}>
            Including a Wide Experience That's Tailor-Made for Your Goals and Ambitions.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-3 mb-10 flex-wrap">
          {tabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => handleTab(i)}
              style={{
                padding: '10px 20px',
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                border: 'none',
                transition: 'all 0.2s',
                background: activeTab === i ? '#c8f000' : '#1a1a1a',
                color: activeTab === i ? '#000' : 'rgba(255,255,255,0.6)',
              }}
            >
              <span>{tab.icon}</span>
              {tab.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          key={activeTab}
          style={{
            background: '#141414',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 24,
            overflow: 'hidden',
            animation: 'fadeInUp 0.4s ease',
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Left info */}
            <div style={{ padding: '48px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(200,240,0,0.12)', border: '1px solid rgba(200,240,0,0.2)', borderRadius: 8, padding: '6px 14px', marginBottom: 24 }}>
                <span style={{ fontSize: 20 }}>{current.icon}</span>
                <span style={{ color: '#c8f000', fontSize: 13, fontWeight: 700 }}>{current.title}</span>
              </div>

              <h3 style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.2, marginBottom: 16, letterSpacing: '-0.02em' }}>
                Master Your{' '}
                <span style={{ color: '#c8f000' }}>{current.title}</span>
              </h3>

              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
                {current.desc}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-8">
                {current.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>
                    <span style={{ color: '#c8f000', fontWeight: 700, fontSize: 16 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>

              <button className="lime-btn" style={{ fontSize: 14, padding: '12px 28px' }}>
                Explore Program →
              </button>
            </div>

            {/* Right image */}
            <div style={{ position: 'relative', minHeight: 380 }}>
              <img
                src={current.img}
                alt={current.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #141414 0%, transparent 30%)' }} />
              <div style={{ position: 'absolute', bottom: 20, right: 20 }}>
                <div className="stat-badge">
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Program Rating</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: '#c8f000' }}>4.9 ★</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {tabs.map((_, i) => (
            <span
              key={i}
              className={`swiper-dot ${dots === i ? 'active' : ''}`}
              onClick={() => handleTab(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatSetsUsApart;
