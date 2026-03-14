import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import hackathons from '../data/hackathons'

const stats = [
  { label: 'Total Hackathons', value: hackathons.length, suffix: '' },
  { label: 'Cities', value: 12, suffix: '+' },
  { label: 'Active Teams', value: 340, suffix: '+' },
  { label: 'Projects Built', value: 1200, suffix: '+' },
]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0b0f' }}>
      <Navbar />

      {/* Hero section */}
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Background decorations */}
        <div style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: -50,
          left: -80,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(96,165,250,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '6rem 1.5rem 4rem' }}>
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6" style={{ animation: 'fadeInUp 0.5s ease both' }}>
            <div style={{ width: 24, height: 1, background: '#f59e0b' }} />
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b' }}>
              Command Center
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: 'Syne',
              fontWeight: 800,
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#e2e8f0',
              margin: '0 0 1.5rem',
              maxWidth: 700,
              animation: 'fadeInUp 0.5s 0.1s ease both',
            }}
          >
            Hackathon
            <br />
            <span style={{ color: '#f59e0b' }}>Dashboard</span>
          </h1>

          <p
            style={{
              fontSize: '1rem',
              color: '#64748b',
              lineHeight: 1.7,
              maxWidth: 480,
              margin: '0 0 2.5rem',
              animation: 'fadeInUp 0.5s 0.2s ease both',
            }}
          >
            Manage hackathons, track projects, and follow teams — all in one clean interface built for builders.
          </p>

          {/* CTA */}
          <div style={{ animation: 'fadeInUp 0.5s 0.3s ease both', display: 'inline-block' }}>
            <button
              className="btn-primary flex items-center gap-3"
              onClick={() => navigate('/hackathons')}
              style={{ fontSize: '0.8rem' }}
            >
              <span>Go to Hackathon Listing</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="divider" />
      </div>

      {/* Stats row */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1px', background: '#1a1f2e' }}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                background: '#0a0b0f',
                padding: '2rem 1.5rem',
                animation: `fadeInUp 0.5s ${0.4 + i * 0.07}s ease both`,
              }}
            >
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '2.5rem', color: '#e2e8f0', lineHeight: 1, marginBottom: '0.5rem' }}>
                {stat.value}
                <span style={{ color: '#f59e0b' }}>{stat.suffix}</span>
              </div>
              <div style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
        <div className="divider" />
      </div>

      {/* Recent hackathons preview */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        <div className="flex items-center justify-between mb-6" style={{ animation: 'fadeInUp 0.5s 0.6s ease both' }}>
          <div>
            <div style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#f59e0b', marginBottom: '0.25rem' }}>
              Upcoming
            </div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.25rem', color: '#e2e8f0', margin: 0 }}>
              Recent Hackathons
            </h2>
          </div>
          <button
            className="btn-secondary"
            onClick={() => navigate('/hackathons')}
          >
            View All
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1px', background: '#1a1f2e', animation: 'fadeInUp 0.5s 0.7s ease both' }}>
          {hackathons.slice(0, 3).map(h => (
            <div
              key={h.id}
              style={{ background: '#0a0b0f', padding: '1.5rem', cursor: 'pointer', transition: 'background 0.2s' }}
              onClick={() => navigate(`/hackathons/${h.id}/projects`)}
              onMouseEnter={e => e.currentTarget.style.background = '#111318'}
              onMouseLeave={e => e.currentTarget.style.background = '#0a0b0f'}
            >
              <div style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#3f4757', marginBottom: '0.5rem' }}>
                {h.date}
              </div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.9rem', color: '#e2e8f0', marginBottom: '0.4rem' }}>
                {h.name}
              </div>
              <div style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#64748b' }}>
                {h.location}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer line */}
      <div style={{ borderTop: '1px solid #1a1f2e', padding: '1.5rem', textAlign: 'center' }}>
        <span style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#3f4757', letterSpacing: '0.1em' }}>
          HACKBOARD — Built with React + Vite + Tailwind
        </span>
      </div>
    </div>
  )
}
