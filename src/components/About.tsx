const features = [
  { icon: '🥗', title: 'Nutrition Guidance', desc: 'Personalized meal plans tailored to your goals' },
  { icon: '🏋️', title: 'Expert Trainers', desc: 'Certified professionals with proven track records' },
  { icon: '📈', title: 'Progress Tracking', desc: 'Advanced analytics to monitor your growth' },
  { icon: '👑', title: 'Premium Membership', desc: 'Exclusive access to elite training programs' },
  { icon: '🤝', title: 'Community Support', desc: 'Join a tribe of like-minded fitness warriors' },
  { icon: '⚡', title: 'Next-Level Fitness Support', desc: 'Round-the-clock coaching and recovery tools' },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            <p className="section-label mb-4">Why Choose Us</p>
            <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
              Inspired to<br />
              Inspire Your Best Self
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, lineHeight: 1.8, marginBottom: 40, maxWidth: 480 }}>
              More than a training platform — we're a movement to engage, motivate, and transform you from within.
            </p>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={i} className="card-feature flex items-start gap-3">
                  <span style={{ fontSize: 22, lineHeight: 1 }}>{f.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{f.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12.5, lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Image with overlays */}
          <div className="relative">
            <div style={{ borderRadius: 24, overflow: 'hidden', position: 'relative', height: 560 }}>
              <img
                src="https://images.pexels.com/photos/8874355/pexels-photo-8874355.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                alt="Inspired Athlete"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />
            </div>

            {/* Floating stat card */}
            <div className="stat-badge absolute" style={{ bottom: 40, left: -20, padding: '16px 20px', minWidth: 180 }}>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>Members Transformed</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#c8f000', lineHeight: 1 }}>12,000+</div>
              <div className="flex items-center gap-2 mt-2">
                {[1,2,3,4,5].map(i => (
                  <div key={i} style={{ width: 24, height: 24, borderRadius: '50%', background: '#1a1a1a', border: '2px solid #0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 10 }}>👤</span>
                  </div>
                ))}
                <span style={{ fontSize: 12, color: '#c8f000', fontWeight: 700 }}>+more</span>
              </div>
            </div>

            {/* Top badge */}
            <div className="stat-badge absolute" style={{ top: 30, right: -10, padding: '12px 16px' }}>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Success Rate</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: '#c8f000' }}>98%</div>
              <div className="progress-bar mt-2" style={{ width: 80 }}>
                <div className="progress-fill" style={{ width: '98%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
