import { useState } from 'react';

const trainers = [
  {
    name: 'Blake Hunter',
    role: 'Strength & Conditioning',
    specialty: 'Powerlifting',
    experience: '8 years',
    clients: '200+',
    rating: 4.9,
    img: 'https://images.pexels.com/photos/32695885/pexels-photo-32695885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
  {
    name: 'Liam Crossfit',
    role: 'CrossFit & Functional',
    specialty: 'HIIT Training',
    experience: '6 years',
    clients: '180+',
    rating: 4.8,
    img: 'https://images.pexels.com/photos/29793975/pexels-photo-29793975.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
  {
    name: 'Logan Torque',
    role: 'Body Transformation',
    specialty: 'Nutrition & Sculpting',
    experience: '10 years',
    clients: '350+',
    rating: 5.0,
    img: 'https://images.pexels.com/photos/32695888/pexels-photo-32695888.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  },
];

const Trainers = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="trainers" className="py-24 relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Meet Our Experts</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Your Fitness<br />
            Goals, Their Expertise
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Our World-Class Trainer Range — Bring Unmatched Expertise And Passion For Increasing Your Training Results.
          </p>
        </div>

        {/* Trainer Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {trainers.map((trainer, i) => (
            <div
              key={i}
              className="trainer-card"
              style={{
                borderRadius: 20,
                overflow: 'hidden',
                background: '#141414',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.2s, transform 0.2s',
                transform: hoveredIdx === i ? 'translateY(-4px)' : 'translateY(0)',
                borderColor: hoveredIdx === i ? '#c8f000' : 'rgba(255,255,255,0.07)',
                cursor: 'pointer',
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Image */}
              <div style={{ position: 'relative', height: 340, overflow: 'hidden' }}>
                <img
                  src={trainer.img}
                  alt={trainer.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    transition: 'transform 0.4s ease, filter 0.3s',
                    filter: hoveredIdx === i ? 'grayscale(0%) brightness(1.05)' : 'grayscale(20%)',
                    transform: hoveredIdx === i ? 'scale(1.04)' : 'scale(1)',
                  }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #141414 0%, transparent 55%)' }} />

                {/* Specialty badge */}
                <div style={{
                  position: 'absolute',
                  top: 14,
                  left: 14,
                  background: 'rgba(200,240,0,0.15)',
                  border: '1px solid rgba(200,240,0,0.3)',
                  color: '#c8f000',
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '4px 12px',
                  borderRadius: 6,
                }}>
                  {trainer.specialty}
                </div>

                {/* Rating */}
                <div className="stat-badge absolute" style={{ top: 14, right: 14, padding: '5px 12px' }}>
                  <span style={{ color: '#c8f000', fontWeight: 800, fontSize: 13 }}>★ {trainer.rating}</span>
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '20px 24px 28px' }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4, letterSpacing: '-0.01em' }}>{trainer.name}</h3>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginBottom: 16 }}>{trainer.role}</p>

                {/* Stats */}
                <div className="flex items-center gap-4 mb-4">
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: '10px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#c8f000' }}>{trainer.experience}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Experience</div>
                  </div>
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: '10px 14px', textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: '#c8f000' }}>{trainer.clients}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Clients</div>
                  </div>
                </div>

                <button
                  className="lime-btn"
                  style={{
                    width: '100%',
                    fontSize: 14,
                    padding: '11px 0',
                    textAlign: 'center',
                    display: 'block',
                    background: hoveredIdx === i ? '#c8f000' : 'transparent',
                    color: hoveredIdx === i ? '#000' : 'rgba(255,255,255,0.6)',
                    border: hoveredIdx === i ? 'none' : '1px solid rgba(255,255,255,0.15)',
                    transition: 'all 0.2s',
                  }}
                >
                  Book Session →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <span className="swiper-dot active" />
          <span className="swiper-dot" />
          <span className="swiper-dot" />
        </div>
      </div>
    </section>
  );
};

export default Trainers;
