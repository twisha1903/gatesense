import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const features = [
  { icon: '🛡️', bg: 'var(--teal-dim)',   title: 'Smart Gate Access',    desc: 'Approve or deny visitors instantly from your phone. Real-time alerts for every entry & exit.' },
  { icon: '💳', bg: 'var(--blue-dim)',   title: 'Automated Billing',    desc: 'Auto-generate maintenance bills, collect payments digitally. Zero manual follow-ups needed.' },
  { icon: '🎟️', bg: 'var(--purple-dim)', title: 'Amenity Booking',      desc: 'Residents book clubhouse, gym, or pool slots in seconds. No double-bookings ever.' },
  { icon: '📢', bg: 'var(--amber-dim)',  title: 'Digital Notice Board', desc: 'Broadcast community announcements instantly. Keep every resident in the loop.' },
  { icon: '🔧', bg: 'var(--red-dim)',    title: 'Complaint Tracker',    desc: 'Residents raise issues, admins resolve them. Full visibility on status at all times.' },
  { icon: '👷', bg: 'var(--green-dim)',  title: 'Staff Management',     desc: 'Track attendance for guards, housekeeping & maintenance staff in real time.' },
];

const stats = [
  { value: '500+', label: 'Societies' },
  { value: '1.2L+', label: 'Residents' },
  { value: '99.8%', label: 'Uptime' },
  { value: '4.9★', label: 'Rating' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing-nav">
        <div className="landing-nav-logo">⚡ GateSense</div>
        <ul className="landing-nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#stats">About</a></li>
          <li>
            <button className="btn btn-primary" style={{ padding: '9px 20px', fontSize: 13 }} onClick={() => navigate('/dashboard')}>
              Open App
            </button>
          </li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <svg className="hero-mesh" viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="g1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00d4aa" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00d4aa" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="g2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="450" cy="150" r="200" fill="url(#g1)" />
          <circle cx="350" cy="350" r="180" fill="url(#g2)" />
          {Array.from({ length: 12 }, (_, row) =>
            Array.from({ length: 15 }, (_, col) => (
              <circle key={`${row}-${col}`} cx={col * 40 + 20} cy={row * 40 + 20} r={1} fill="rgba(99,179,237,0.2)" />
            ))
          )}
        </svg>

        <div className="hero-badge">
          <span className="hero-badge-dot" />
          India's Smartest Society OS
        </div>

        <h1>
          Your Society,<br />
          <span>Fully Automated.</span>
        </h1>

        <p className="hero-desc">
          GateSense replaces logbooks, paper receipts, and WhatsApp chaos with a single
          intelligent platform for gates, payments, complaints, and community management.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
            Explore Dashboard <ArrowRight size={16} />
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/visitors')}>
            View Live Demo
          </button>
        </div>

        <div style={{ display: 'flex', gap: 20, marginTop: 32, flexWrap: 'wrap' }}>
          {['Free to set up', 'No hardware required', 'Works on any phone'].map(t => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)' }}>
              <CheckCircle2 size={14} color="var(--teal)" />
              {t}
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section id="stats" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '40px 60px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, textAlign: 'center' }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: 'var(--teal)', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 6, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features-section">
        <div className="features-heading">
          <h2>Everything in one place</h2>
          <p>From the front gate to your finance sheet — GateSense covers it all.</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon" style={{ background: f.bg }}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', background: 'var(--bg-card)', border: '1px solid var(--border-active)', borderRadius: 24, padding: '48px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, left: -60, width: 200, height: 200, background: 'var(--teal-glow)', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.3 }} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12 }}>Ready to explore?</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>Jump into the dashboard and see GateSense in action with sample data.</p>
          <button className="btn btn-primary" style={{ fontSize: 15, padding: '12px 32px' }} onClick={() => navigate('/dashboard')}>
            Go to Dashboard <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '24px 60px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 12 }}>
        © 2025 GateSense — Built with ❤️ for smarter communities
      </footer>
    </div>
  );
}