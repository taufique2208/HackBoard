/**
 * BettingPoolPanel.jsx
 *
 * Displays the live betting pool data fetched from BettingPool contract events.
 * Shows total pool size and a ranked list of bettors with their amounts and pool share.
 */

import { useBettingPool, shortAddress } from '../hooks/useBettingPool'

// ── Sub-components ────────────────────────────────────────────────────────────

function Skeleton({ width = '100%', height = 16, style = {} }) {
  return (
    <div
      style={{
        width,
        height,
        background: 'linear-gradient(90deg, #181c24 25%, #1e2330 50%, #181c24 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        borderRadius: 2,
        ...style,
      }}
    />
  )
}

function PoolStat({ label, value, highlight = false }) {
  return (
    <div
      style={{
        background: highlight ? 'rgba(245,158,11,0.06)' : '#0a0b0f',
        border: `1px solid ${highlight ? 'rgba(245,158,11,0.2)' : '#1e2330'}`,
        padding: '1rem 1.25rem',
        flex: 1,
        minWidth: 120,
      }}
    >
      <div style={{ fontFamily: 'DM Mono', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: highlight ? '#f59e0b' : '#64748b', marginBottom: '0.4rem' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.4rem', color: highlight ? '#f59e0b' : '#e2e8f0', lineHeight: 1 }}>
        {value}
      </div>
    </div>
  )
}

function BettorRow({ bettor, rank, index }) {
  const isTop = rank === 1

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderBottom: '1px solid #111318',
        animation: `fadeInUp 0.3s ${index * 0.04}s ease both`,
        background: isTop ? 'rgba(245,158,11,0.03)' : 'transparent',
        transition: 'background 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
      onMouseLeave={e => e.currentTarget.style.background = isTop ? 'rgba(245,158,11,0.03)' : 'transparent'}
    >
      {/* Rank */}
      <div
        style={{
          width: 22,
          height: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: isTop ? '#f59e0b' : '#1a1f2e',
          fontFamily: 'DM Mono',
          fontWeight: 500,
          fontSize: '0.62rem',
          color: isTop ? '#0a0b0f' : '#64748b',
        }}
      >
        {rank}
      </div>

      {/* Address */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'DM Mono',
            fontSize: '0.75rem',
            color: isTop ? '#f59e0b' : '#94a3b8',
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
          title={bettor.address}
        >
          {bettor.address}
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: '0.6rem', color: '#3f4757', marginTop: 2 }}>
          {shortAddress(bettor.address)}
        </div>
      </div>

      {/* Share bar */}
      <div style={{ width: 64, flexShrink: 0 }}>
        <div style={{ height: 3, background: '#1a1f2e', marginBottom: 3, overflow: 'hidden' }}>
          <div
            style={{
              height: '100%',
              width: `${bettor.share}%`,
              background: isTop
                ? 'linear-gradient(90deg, #f59e0b, #d97706)'
                : 'linear-gradient(90deg, #334155, #475569)',
              transition: 'width 0.6s ease',
            }}
          />
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: '0.6rem', color: '#64748b', textAlign: 'right' }}>
          {bettor.share}%
        </div>
      </div>

      {/* Amount */}
      <div style={{ textAlign: 'right', flexShrink: 0, minWidth: 80 }}>
        <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.85rem', color: isTop ? '#f59e0b' : '#e2e8f0' }}>
          ${bettor.formatted}
        </div>
        <div style={{ fontFamily: 'DM Mono', fontSize: '0.58rem', color: '#3f4757' }}>USDC</div>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function BettingPoolPanel() {
  const { bettors, totalPool, loading, error, refresh, lastBlock } = useBettingPool()
  console.log("Rendering BettingPoolPanel with bettors:", bettors, "and totalPool:", totalPool)

  return (
    <div
      style={{
        background: '#111318',
        border: '1px solid #1e2330',
        overflow: 'hidden',
        animation: 'fadeInUp 0.5s 0.2s ease both',
      }}
    >
      {/* Panel header */}
      <div
        style={{
          padding: '1rem 1.25rem',
          borderBottom: '1px solid #1a1f2e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div className="flex items-center gap-2">
          {/* Live pulse dot */}
          <div style={{ position: 'relative', width: 8, height: 8, flexShrink: 0 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#34d399' }} />
            <div
              style={{
                position: 'absolute',
                inset: -2,
                borderRadius: '50%',
                background: 'rgba(52,211,153,0.3)',
                animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite',
              }}
            />
          </div>
          <span
            style={{
              fontFamily: 'Syne',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: '#e2e8f0',
              letterSpacing: '0.02em',
            }}
          >
            Betting Pool
          </span>
          <span className="tag tag-green" style={{ fontSize: '0.58rem' }}>
            Base Sepolia
          </span>
        </div>

        <div className="flex items-center gap-2">
          {lastBlock && (
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.6rem', color: '#3f4757', letterSpacing: '0.06em' }}>
              block #{lastBlock.toLocaleString()}
            </span>
          )}
          <button
            onClick={refresh}
            disabled={loading}
            title="Refresh"
            style={{
              background: 'transparent',
              border: '1px solid #252a35',
              color: '#64748b',
              width: 28,
              height: 28,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: loading ? 0.4 : 1,
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => !loading && (e.currentTarget.style.borderColor = '#f59e0b', e.currentTarget.style.color = '#f59e0b')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#252a35', e.currentTarget.style.color = '#64748b')}
          >
            <svg
              width="11" height="11"
              viewBox="0 0 11 11"
              fill="none"
              style={{ animation: loading ? 'spin 1s linear infinite' : 'none' }}
            >
              <path d="M9.5 5.5A4 4 0 1 1 5.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              <path d="M9.5 1.5v4h-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '1px', background: '#1a1f2e', borderBottom: '1px solid #1a1f2e' }}>
        {loading ? (
          <>
            <div style={{ flex: 1, padding: '1rem 1.25rem', background: '#111318' }}>
              <Skeleton width={60} height={10} style={{ marginBottom: 8 }} />
              <Skeleton width={90} height={22} />
            </div>
            <div style={{ flex: 1, padding: '1rem 1.25rem', background: '#111318' }}>
              <Skeleton width={50} height={10} style={{ marginBottom: 8 }} />
              <Skeleton width={40} height={22} />
            </div>
          </>
        ) : (
          <>
            <PoolStat label="Total Pool" value={`$${totalPool.formatted}`} highlight />
            <PoolStat label="Bettors" value={bettors.bets ? bettors.bets.length : 0} />
          </>
        )}
      </div>

      {/* Error state */}
      {error && (
        <div style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <circle cx="6.5" cy="6.5" r="5.5" stroke="#f87171" strokeWidth="1.2"/>
            <path d="M6.5 4v3M6.5 9v.5" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#f87171' }}>
            {error}
          </span>
        </div>
      )}

      {/* Bettors list */}
      {!error && (
        <div>
          {/* List header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0.5rem 1rem',
              borderBottom: '1px solid #111318',
              gap: '0.75rem',
            }}
          >
            <div style={{ width: 22 }} />
            <div style={{ flex: 1, fontFamily: 'DM Mono', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3f4757' }}>
              Address
            </div>
            <div style={{ width: 64, fontFamily: 'DM Mono', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3f4757', textAlign: 'right' }}>
              Share
            </div>
            <div style={{ minWidth: 80, fontFamily: 'DM Mono', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#3f4757', textAlign: 'right' }}>
              Amount
            </div>
          </div>

          {/* Skeleton rows */}
          {loading && (
            <div style={{ padding: '0.75rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[...Array(3)].map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <Skeleton width={22} height={22} />
                  <Skeleton height={14} />
                  <Skeleton width={64} height={14} />
                  <Skeleton width={80} height={14} />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && (!bettors.bets || bettors.bets.length === 0) && (
            <div style={{ padding: '2.5rem 1rem', textAlign: 'center' }}>
              <div style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#3f4757', letterSpacing: '0.08em' }}>
                No bets placed yet
              </div>
            </div>
          )}

          {/* Bettor rows */}
          {!loading && bettors.bets && bettors.bets.map((bettor, i) => (
            <BettorRow key={bettor.address} bettor={bettor} rank={i + 1} index={i} />
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: '0.6rem 1rem', borderTop: '1px solid #111318', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4" stroke="#3f4757" strokeWidth="1"/>
          <path d="M5 3v2.5L7 7" stroke="#3f4757" strokeWidth="1" strokeLinecap="round"/>
        </svg>
        <span style={{ fontFamily: 'DM Mono', fontSize: '0.6rem', color: '#3f4757', letterSpacing: '0.06em' }}>
          Auto-refreshes every 30s · Source: BetPlaced events
        </span>
      </div>

      {/* Inject keyframes needed by this component */}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
