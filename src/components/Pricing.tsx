import { useState } from 'react';

const plans = [
  {
    name: 'Starter',
    price: { monthly: 29, annual: 19 },
    desc: 'Perfect for beginners starting their fitness journey',
    features: [
      'Access to 50+ workouts',
      'Basic nutrition guides',
      'Community access',
      'Progress tracking',
      'Mobile app access',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Elite',
    price: { monthly: 59, annual: 39 },
    desc: 'Most popular — for serious fitness enthusiasts',
    features: [
      'Access to 200+ workouts',
      'Personalized meal plans',
      '1 monthly trainer session',
      'Advanced analytics',
      'Priority support',
      'Exclusive content',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Pro',
    price: { monthly: 99, annual: 69 },
    desc: 'For elite athletes and competitive bodybuilders',
    features: [
      'Unlimited everything',
      'Custom training programs',
      '4 monthly trainer sessions',
      'Body composition analysis',
      '24/7 concierge support',
      'Competition prep',
      'Recovery protocols',
    ],
    cta: 'Go Pro',
    popular: false,
  },
];

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="section-label mb-4">Pricing Plans</p>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Choose Your<br />
            <span style={{ color: '#c8f000' }}>Transformation</span> Plan
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }}>
            Flexible plans designed for every stage of your fitness journey. No hidden fees.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span style={{ fontSize: 14, fontWeight: 600, color: !annual ? 'white' : 'rgba(255,255,255,0.4)' }}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              style={{
                width: 52,
                height: 28,
                borderRadius: 999,
                background: annual ? '#c8f000' : '#1a1a1a',
                border: '1px solid rgba(255,255,255,0.1)',
                position: 'relative',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
            >
              <div style={{
                position: 'absolute',
                top: 3,
                left: annual ? 27 : 3,
                width: 20,
                height: 20,
                borderRadius: '50%',
                background: annual ? '#000' : 'rgba(255,255,255,0.4)',
                transition: 'left 0.2s',
              }} />
            </button>
            <span style={{ fontSize: 14, fontWeight: 600, color: annual ? 'white' : 'rgba(255,255,255,0.4)' }}>
              Annual
              <span style={{ marginLeft: 8, background: '#c8f000', color: '#000', fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 4 }}>
                SAVE 35%
              </span>
            </span>
          </div>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={i}
              style={{
                background: plan.popular ? 'linear-gradient(160deg, #1a2a00, #111b00)' : '#141414',
                border: `1px solid ${plan.popular ? '#c8f000' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 24,
                padding: '36px 32px',
                position: 'relative',
                transition: 'transform 0.2s',
              }}
              onMouseOver={e => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'}
              onMouseOut={e => (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#c8f000',
                  color: '#000',
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '4px 16px',
                  borderRadius: 999,
                  letterSpacing: '0.08em',
                  whiteSpace: 'nowrap',
                }}>
                  MOST POPULAR
                </div>
              )}

              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: plan.popular ? '#c8f000' : 'rgba(255,255,255,0.5)', marginBottom: 8 }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                  <span style={{ fontSize: 44, fontWeight: 900, letterSpacing: '-0.03em', color: plan.popular ? '#c8f000' : 'white' }}>
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>/mo</span>
                </div>
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{plan.desc}</p>
              </div>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>
                    <span style={{ color: '#c8f000', fontWeight: 800, fontSize: 16, flexShrink: 0 }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                style={{
                  width: '100%',
                  padding: '14px 0',
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: plan.popular ? '#c8f000' : 'transparent',
                  color: plan.popular ? '#000' : 'rgba(255,255,255,0.7)',
                  border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.15)',
                } as React.CSSProperties}
                onMouseOver={e => {
                  if (!plan.popular) {
                    (e.currentTarget as HTMLButtonElement).style.background = '#c8f000';
                    (e.currentTarget as HTMLButtonElement).style.color = '#000';
                    (e.currentTarget as HTMLButtonElement).style.border = 'none';
                  }
                }}
                onMouseOut={e => {
                  if (!plan.popular) {
                    (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.7)';
                    (e.currentTarget as HTMLButtonElement).style.border = '1px solid rgba(255,255,255,0.15)';
                  }
                }}
              >
                {plan.cta} →
              </button>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className="text-center mt-12">
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13.5 }}>
            🔒 30-day money-back guarantee &nbsp;•&nbsp; Cancel anytime &nbsp;•&nbsp; No credit card required for trial
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
