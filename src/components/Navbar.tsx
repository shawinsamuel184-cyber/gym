import { useState } from 'react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{ background: '#c8f000', borderRadius: '8px', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="#000" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontWeight: 800, fontSize: 18, letterSpacing: '-0.02em' }}>
            Fit<span style={{ color: '#c8f000' }}>Fusion</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <span className="nav-link" onClick={() => scrollTo('about')}>About</span>
          <span className="nav-link" onClick={() => scrollTo('programs')}>Programs</span>
          <span className="nav-link" onClick={() => scrollTo('trainers')}>Trainers</span>
          <span className="nav-link" onClick={() => scrollTo('pricing')}>Pricing</span>
          <span className="nav-link" onClick={() => scrollTo('contact')}>Contact</span>
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <button className="outline-btn text-sm" onClick={() => scrollTo('contact')}>Log In</button>
          <button className="lime-btn text-sm" onClick={() => scrollTo('contact')}>Try Now</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4" style={{ background: 'rgba(10,10,10,0.97)' }}>
          <span className="nav-link text-lg" onClick={() => scrollTo('about')}>About</span>
          <span className="nav-link text-lg" onClick={() => scrollTo('programs')}>Programs</span>
          <span className="nav-link text-lg" onClick={() => scrollTo('trainers')}>Trainers</span>
          <span className="nav-link text-lg" onClick={() => scrollTo('pricing')}>Pricing</span>
          <span className="nav-link text-lg" onClick={() => scrollTo('contact')}>Contact</span>
          <div className="flex gap-3 mt-2">
            <button className="outline-btn text-sm flex-1" onClick={() => scrollTo('contact')}>Log In</button>
            <button className="lime-btn text-sm flex-1" onClick={() => scrollTo('contact')}>Try Now</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
