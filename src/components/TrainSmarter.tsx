const workouts = [
  {
    title: 'Barbell Basics',
    tag: 'Strength',
    img: 'https://images.pexels.com/photos/2261481/pexels-photo-2261481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
  {
    title: 'Kettlebell Masterclass',
    tag: 'Power',
    img: 'https://images.pexels.com/photos/6628962/pexels-photo-6628962.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
  {
    title: 'Cardio Power Boost',
    tag: 'Cardio',
    img: 'https://images.pexels.com/photos/35285560/pexels-photo-35285560.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
  {
    title: 'Hypertrophy',
    tag: 'Muscle',
    img: 'https://images.pexels.com/photos/30165252/pexels-photo-30165252.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
  {
    title: 'Rope Climbing',
    tag: 'Functional',
    img: 'https://images.pexels.com/photos/28805366/pexels-photo-28805366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
  {
    title: 'TRX Suspension',
    tag: 'Core',
    img: 'https://images.pexels.com/photos/19025671/pexels-photo-19025671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600',
  },
];

const tagColors: Record<string, string> = {
  Strength: '#c8f000',
  Power: '#ff6b00',
  Cardio: '#00c8ff',
  Muscle: '#c8f000',
  Functional: '#ff3366',
  Core: '#a855f7',
};

const TrainSmarter = () => {
  return (
    <section id="workouts" className="py-24 relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Our Workouts</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Train Smarter<br />
            Unleash Your Potential
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Access our performance-backed workout library. Expert-built, results-driven training programs that help you Achieve Incredible Results, Too.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {workouts.map((w, i) => (
            <div key={i} className="workout-card group cursor-pointer" style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', aspectRatio: '1' }}>
              <img
                src={w.img}
                alt={w.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                onMouseOver={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }}
              />
              {/* Overlay */}
              <div className="img-overlay" style={{ position: 'absolute', inset: 0 }} />

              {/* Tag */}
              <div style={{
                position: 'absolute',
                top: 12,
                left: 12,
                background: tagColors[w.tag] || '#c8f000',
                color: '#000',
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 10px',
                borderRadius: 6,
                letterSpacing: '0.05em',
              }}>
                {w.tag}
              </div>

              {/* Title */}
              <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
                <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2 }}>{w.title}</div>
              </div>

              {/* Hover button */}
              <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0,0,0,0)',
                transition: 'background 0.3s',
              }}
                className="hover:bg-black/40"
              >
                <button
                  style={{
                    opacity: 0,
                    transform: 'scale(0.8)',
                    transition: 'all 0.3s',
                    background: '#c8f000',
                    color: '#000',
                    border: 'none',
                    borderRadius: 999,
                    padding: '10px 20px',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                  className="group-hover:opacity-100 group-hover:scale-100"
                >
                  Start Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="outline-btn" style={{ fontSize: 15, padding: '14px 36px' }}>
            View All Workouts →
          </button>
        </div>
      </div>
    </section>
  );
};

export default TrainSmarter;
