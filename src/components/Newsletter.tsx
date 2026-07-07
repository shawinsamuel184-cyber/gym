import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  return (
    <section id="contact" className="py-12 px-4 md:px-8" style={{ background: '#0a0a0a' }}>
      <div
        style={{
          background: '#c8f000',
          borderRadius: 24,
          padding: 'clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background decorative elements */}
        <div style={{
          position: 'absolute',
          top: -80,
          right: -80,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.06)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: -60,
          left: -60,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.04)',
        }} />

        <div className="relative z-10 text-center">
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.5)', marginBottom: 12 }}>
            Join The Movement
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 900, color: '#000', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 16 }}>
            Connect Engage Transform
          </h2>
          <p style={{ color: 'rgba(0,0,0,0.55)', fontSize: 15, maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Get exclusive fitness tips, early access to new programs, and weekly motivation delivered straight to your inbox.
          </p>

          {/* Form */}
          {submitted ? (
            <div style={{
              background: 'rgba(0,0,0,0.1)',
              borderRadius: 999,
              padding: '16px 32px',
              display: 'inline-block',
              fontSize: 16,
              fontWeight: 700,
              color: '#000',
            }}>
              🎉 You're in! Welcome to FitFusion.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex items-center gap-3 max-w-lg mx-auto flex-wrap justify-center">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                style={{
                  flex: 1,
                  minWidth: 220,
                  background: 'rgba(0,0,0,0.12)',
                  border: '1px solid rgba(0,0,0,0.15)',
                  outline: 'none',
                  borderRadius: 999,
                  padding: '14px 24px',
                  color: '#000',
                  fontSize: 14,
                  fontWeight: 500,
                }}
                className="placeholder-black/40"
              />
              <button
                type="submit"
                style={{
                  background: '#000',
                  color: '#c8f000',
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: '14px 32px',
                  fontSize: 14,
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s',
                }}
                onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.background = '#111'; }}
                onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.background = '#000'; }}
              >
                Join Now →
              </button>
            </form>
          )}

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(0,0,0,0.55)', fontSize: 13, fontWeight: 500 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              No spam, ever
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(0,0,0,0.55)', fontSize: 13, fontWeight: 500 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Free forever
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(0,0,0,0.55)', fontSize: 13, fontWeight: 500 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              Unsubscribe anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
