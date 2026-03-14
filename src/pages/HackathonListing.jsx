import { useState } from 'react'
import Navbar from '../components/Navbar'
import HackathonCard from '../components/HackathonCard'
import hackathons from '../data/hackathons'

export default function HackathonListing() {
  const [search, setSearch] = useState('')

  const filtered = hackathons.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.location.toLowerCase().includes(search.toLowerCase()) ||
    h.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div style={{ minHeight: '100vh', background: '#0a0b0f' }}>
      <Navbar />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        {/* Page Header */}
        <div style={{ marginBottom: '3rem' }}>
          <div className="flex items-center gap-3 mb-4" style={{ animation: 'fadeInUp 0.4s ease both' }}>
            <div style={{ width: 24, height: 1, background: '#f59e0b' }} />
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b' }}>
              All Events
            </span>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4" style={{ animation: 'fadeInUp 0.4s 0.05s ease both' }}>
            <div>
              <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', letterSpacing: '-0.02em', color: '#e2e8f0', margin: 0, lineHeight: 1.1 }}>
                Hackathon Listing
              </h1>
              <p style={{ fontFamily: 'DM Sans', fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>
                {filtered.length} events · Click any hackathon to explore its projects
              </p>
            </div>

            {/* Search */}
            <div style={{ position: 'relative', width: '100%', maxWidth: 280 }}>
              <svg
                width="13" height="13"
                viewBox="0 0 13 13"
                fill="none"
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              >
                <circle cx="5.5" cy="5.5" r="4" stroke="#64748b" strokeWidth="1.3"/>
                <path d="M10 10l-2-2" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <input
                type="text"
                className="input-field"
                placeholder="Search by name, location, tag…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '2.25rem', fontSize: '0.8rem' }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal divider */}
        <div className="divider mb-8" />

        {/* Grid */}
        {filtered.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1px', background: '#1a1f2e' }}>
            {filtered.map((h, i) => (
              <div key={h.id} style={{ background: '#0a0b0f' }}>
                <HackathonCard hackathon={h} index={i} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
            <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.5rem', color: '#252a35', marginBottom: '0.75rem' }}>
              No results found
            </div>
            <p style={{ fontFamily: 'DM Mono', fontSize: '0.75rem', color: '#3f4757', letterSpacing: '0.06em' }}>
              Try a different search term
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
