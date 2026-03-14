import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const crumbs = []
  crumbs.push({ label: 'Dashboard', path: '/' })
  if (location.pathname.startsWith('/hackathons')) {
    crumbs.push({ label: 'Hackathons', path: '/hackathons' })
  }
  if (location.pathname.includes('/projects')) {
    crumbs.push({ label: 'Projects', path: location.pathname })
  }

  return (
    <header style={{ borderBottom: '1px solid #1a1f2e' }} className="sticky top-0 z-50" >
      <div
        style={{ background: 'rgba(10, 11, 15, 0.92)', backdropFilter: 'blur(12px)' }}
        className="absolute inset-0"
      />
      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline group">
          <div
            className="w-7 h-7 flex items-center justify-center"
            style={{ background: '#f59e0b', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
          >
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '0.7rem', color: '#0a0b0f' }}>H</span>
          </div>
          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.9rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e2e8f0' }}>
            HackBoard
          </span>
        </Link>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2">
          {crumbs.map((crumb, i) => (
            <span key={crumb.path} className="flex items-center gap-2">
              {i > 0 && (
                <span style={{ color: '#252a35', fontFamily: 'DM Mono', fontSize: '0.7rem' }}>›</span>
              )}
              <Link
                to={crumb.path}
                style={{
                  fontFamily: 'DM Mono',
                  fontSize: '0.72rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: i === crumbs.length - 1 ? '#f59e0b' : '#64748b',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                {crumb.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}
