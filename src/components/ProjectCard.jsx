export default function ProjectCard({ project, index }) {
  // Generate a consistent color per team initial
  const colors = ['tag-amber', 'tag-blue', 'tag-green']
  const colorClass = colors[project.id % colors.length]

  return (
    <div
      style={{
        background: '#111318',
        border: '1px solid #1e2330',
        padding: '1.5rem',
        animation: `fadeInUp 0.4s cubic-bezier(0.4,0,0.2,1) ${index * 0.06}s both`,
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#1e2330'}
    >
      {/* Top row */}
      <div className="flex items-start gap-4 mb-3">
        {/* Avatar */}
        <div
          style={{
            width: 40,
            height: 40,
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1rem', color: '#f59e0b' }}>
            {project.projectName.charAt(0)}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.95rem', color: '#e2e8f0', margin: '0 0 0.25rem', lineHeight: 1.3 }}>
            {project.projectName}
          </h3>
          <div className="flex items-center gap-1.5">
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#64748b', letterSpacing: '0.06em' }}>
              Team:
            </span>
            <span className={`tag ${colorClass}`}>{project.teamName}</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="divider mb-3" />

      {/* Description */}
      <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.65, margin: 0 }}>
        {project.description}
      </p>
    </div>
  )
}
