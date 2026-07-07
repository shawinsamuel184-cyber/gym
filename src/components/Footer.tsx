const Footer = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0d0d0d', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 60 }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 pb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div style={{ background: '#c8f000', borderRadius: '8px', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#000" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.02em' }}>
                Fit<span style={{ color: '#c8f000' }}>Fusion</span>
              </span>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13.5, lineHeight: 1.8, maxWidth: 260, marginBottom: 24 }}>
              The elite fitness platform where performance meets transformation. Join thousands of members on their journey.
            </p>
            {/* Social icons */}
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: 600, letterSpacing: '0.1em', marginBottom: 12 }}>FOLLOW US ON</p>
            <div className="flex items-center gap-3">
              {/* Facebook */}
              <a href="#" onClick={e => e.preventDefault()} style={{ width: 36, height: 36, borderRadius: '50%', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s', textDecoration: 'none' }}
                onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.background = '#c8f000'}
                onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.background = '#1a1a1a'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" onClick={e => e.preventDefault()} style={{ width: 36, height: 36, borderRadius: '50%', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s', textDecoration: 'none' }}
                onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.background = '#c8f000'}
                onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.background = '#1a1a1a'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="#" onClick={e => e.preventDefault()} style={{ width: 36, height: 36, borderRadius: '50%', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s', textDecoration: 'none' }}
                onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.background = '#c8f000'}
                onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.background = '#1a1a1a'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" onClick={e => e.preventDefault()} style={{ width: 36, height: 36, borderRadius: '50%', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s', textDecoration: 'none' }}
                onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.background = '#c8f000'}
                onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.background = '#1a1a1a'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#000" />
                </svg>
              </a>
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 20, color: 'white' }}>Programs</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Strength Training', 'Cardio Blast', 'HIIT Workouts', 'Fat Loss', 'Muscle Gain', 'Endurance'].map(item => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={e => { e.preventDefault(); scrollTo('programs'); }}
                    style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13.5, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.color = '#c8f000'}
                    onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 20, color: 'white' }}>Company</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['About Us', 'Our Trainers', 'Success Stories', 'Pricing', 'Careers', 'Blog'].map((item, i) => {
                const ids = ['about', 'trainers', 'testimonials', 'pricing', 'about', 'about'];
                return (
                  <li key={item}>
                    <a
                      href="#"
                      onClick={e => { e.preventDefault(); scrollTo(ids[i]); }}
                      style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13.5, textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.color = '#c8f000'}
                      onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.45)'}
                    >
                      {item}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 20, color: 'white' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
                <li key={item}>
                  <a
                    href="#"
                    onClick={e => e.preventDefault()}
                    style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13.5, textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseOver={e => (e.currentTarget as HTMLAnchorElement).style.color = '#c8f000'}
                    onMouseOut={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.45)'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 20,
          paddingBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
            © 2025 FitFusion. All rights reserved.
          </p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13 }}>
            Crafted with <span style={{ color: '#c8f000' }}>❤</span> for fitness enthusiasts worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
