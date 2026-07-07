const stats = [
  { value: '12K+', label: 'Active Members' },
  { value: '98%', label: 'Success Rate' },
  { value: '50+', label: 'Expert Trainers' },
  { value: '200+', label: 'Workout Programs' },
  { value: '4.9★', label: 'Average Rating' },
];

const StatsBar = () => {
  return (
    <div style={{ background: '#111111', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#c8f000', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 8, fontWeight: 500 }}>{s.label}</div>
              {i < stats.length - 1 && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 1,
                  height: 40,
                  background: 'rgba(255,255,255,0.07)',
                  display: 'none',
                }} className="hidden md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
