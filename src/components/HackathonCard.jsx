import { useNavigate } from 'react-router-dom'

const tagColors = {
  "AI": "tag-amber",
  "Open Source": "tag-blue",
  "Climate": "tag-green",
  "Sustainability": "tag-green",
  "Health": "tag-blue",
  "Biotech": "tag-blue",
  "Web3": "tag-amber",
  "Blockchain": "tag-amber",
  "Education": "tag-green",
  "EdTech": "tag-green",
  "Social Impact": "tag-amber",
  "Civic Tech": "tag-blue",
  "Robotics": "tag-blue",
  "IoT": "tag-blue",
  "FinTech": "tag-green",
  "Finance": "tag-green",
  "Gaming": "tag-amber",
  "Creative": "tag-amber",
  "Security": "tag-blue",
  "CTF": "tag-blue",
  "AgriTech": "tag-green",
  "Rural": "tag-green",
  "Mobility": "tag-amber",
  "Smart City": "tag-amber",
  "Data": "tag-blue",
  "Space": "tag-amber",
  "Deep Tech": "tag-blue",
  "Creator": "tag-amber",
  "Media": "tag-blue",
}

export default function HackathonCard({ hackathon, index }) {
  const navigate = useNavigate()

  return (
    <div
      className="card-hover cursor-pointer"
      style={{
        background: '#111318',
        border: '1px solid #1e2330',
        padding: '1.5rem',
        animation: `fadeInUp 0.4s cubic-bezier(0.4,0,0.2,1) ${index * 0.04}s both`,
      }}
      onClick={() => navigate(`/hackathons/${hackathon.id}/projects`)}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#3f4757', letterSpacing: '0.08em' }}>
              #{String(hackathon.id).padStart(2, '0')}
            </span>
          </div>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: '#e2e8f0', margin: 0, lineHeight: 1.3 }}>
            {hackathon.name}
          </h3>
        </div>
        <div style={{ flexShrink: 0 }}>
          <div
            style={{
              width: 32,
              height: 32,
              border: '1px solid #252a35',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L10 2M10 2H4M10 2V8" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-1.5">
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <rect x="1" y="2" width="9" height="8" rx="1" stroke="#64748b" strokeWidth="1.2"/>
            <path d="M1 5h9M4 1v2M7 1v2" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#64748b', letterSpacing: '0.04em' }}>
            {hackathon.date}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M5.5 1C3.567 1 2 2.567 2 4.5c0 2.7 3.5 5.5 3.5 5.5S9 7.2 9 4.5C9 2.567 7.433 1 5.5 1z" stroke="#64748b" strokeWidth="1.2"/>
            <circle cx="5.5" cy="4.5" r="1.2" stroke="#64748b" strokeWidth="1.2"/>
          </svg>
          <span style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#64748b', letterSpacing: '0.04em' }}>
            {hackathon.location}
          </span>
        </div>
      </div>

      {/* Description */}
      <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.6, margin: '0 0 1rem' }}>
        {hackathon.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {hackathon.tags.map(tag => (
          <span key={tag} className={`tag ${tagColors[tag] || 'tag-blue'}`}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
