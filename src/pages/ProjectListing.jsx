import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ethers } from 'ethers'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'
import AddProjectModal from '../components/AddProjectModal'
import BettingPoolPanel from '../components/BettingPoolPanel'
import hackathons from '../data/hackathons'
import { fetchProjects, saveProjects } from "../api/jsonbin"

// ── Winner Modal ──────────────────────────────────────────────────────────────


const CONTRACT_ADDRESS = '0xf22b7Bf2578A8d36698a32ee9a02a6F8cE780d98'
const ABI = [
  'function win(address[] calldata winners) external'
]

function WinnerModal({ projects, onClose }) {
  const [selectedId, setSelectedId] = useState(null)
  const [confirmed, setConfirmed] = useState(false)
  const [txStatus, setTxStatus] = useState(null) // 'waiting' | 'pending' | 'success' | 'error'
  const [txHash, setTxHash] = useState(null)
  const [txError, setTxError] = useState(null)

  const selectedProject = projects.find(p => p.id === selectedId)
  const winners = selectedProject?.bettors ? Object.keys(selectedProject.bettors) : []

  async function callWin() {
    if (!winners.length) {
      setTxError('No bettors on this project to pay out.')
      return
    }

    try {
      // 1. Check MetaMask
      if (!window.ethereum) throw new Error('No wallet found. Please install MetaMask.')

      setTxStatus('waiting')
      setTxError(null)

      // 2. Request wallet connection
      await window.ethereum.request({ method: 'eth_requestAccounts' })

      // 3. Switch to Base Sepolia (chainId: 84532)
      try {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: '0x14A34' }], // 84532 in hex
        })
      } catch (switchErr) {
        // Chain not added yet — add it
        if (switchErr.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: '0x14A34',
              chainName: 'Base Sepolia',
              nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
              rpcUrls: ['https://sepolia.base.org'],
              blockExplorerUrls: ['https://sepolia.basescan.org'],
            }],
          })
        } else {
          throw switchErr
        }
      }

      // 4. Create signer + contract
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)

      // 5. Call win() with winner addresses
      setTxStatus('pending')
      const tx = await contract.win(winners)
      setTxHash(tx.hash)

      // 6. Wait for confirmation
      await tx.wait()
      setTxStatus('success')

    } catch (err) {
      console.error(err)
      setTxStatus('error')
      setTxError(
        err?.reason ||
        err?.shortMessage ||
        err?.message ||
        'Transaction failed'
      )
    }
  }

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div style={{
        background: '#111318', border: '1px solid #252a35',
        width: '100%', maxWidth: 520,
        animation: 'fadeInUp 0.3s cubic-bezier(0.4,0,0.2,1)',
      }}>

        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #1a1f2e', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'DM Mono', fontSize: '0.62rem', color: '#f59e0b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
              🏆 Declare Winner
            </div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: '#e2e8f0', margin: 0 }}>
              {confirmed ? `Winner: ${selectedProject?.projectName}` : 'Select Winning Project'}
            </h2>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: '1px solid #252a35', color: '#64748b',
            width: 32, height: 32, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.color = '#f59e0b' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#252a35'; e.currentTarget.style.color = '#64748b' }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Step 1 — Select project */}
        {!confirmed && (
          <>
            <div style={{ padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: 300, overflowY: 'auto' }}>
              {projects.map(p => {
                const bettorCount = p.bettors ? Object.keys(p.bettors).length : 0
                const isSelected = selectedId === p.id
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedId(p.id)}
                    style={{
                      padding: '0.875rem 1rem', cursor: 'pointer',
                      border: `1px solid ${isSelected ? 'rgba(245,158,11,0.5)' : '#1e2330'}`,
                      background: isSelected ? 'rgba(245,158,11,0.06)' : '#0a0b0f',
                      transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
                    }}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.borderColor = '#2d3548' }}
                    onMouseLeave={e => { if (!isSelected) e.currentTarget.style.borderColor = '#1e2330' }}
                  >
                    <div>
                      <div style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '0.875rem', color: isSelected ? '#f59e0b' : '#e2e8f0' }}>
                        {p.projectName}
                      </div>
                      <div style={{ fontFamily: 'DM Mono', fontSize: '0.62rem', color: '#64748b', marginTop: 2 }}>
                        {p.teamName}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                      {bettorCount > 0 && (
                        <span style={{
                          fontFamily: 'DM Mono', fontSize: '0.6rem', padding: '0.15rem 0.5rem',
                          background: 'rgba(52,211,153,0.1)', color: '#34d399',
                          border: '1px solid rgba(52,211,153,0.2)',
                        }}>
                          {bettorCount} bettor{bettorCount !== 1 ? 's' : ''}
                        </span>
                      )}
                      {isSelected && (
                        <div style={{ width: 18, height: 18, background: '#f59e0b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2.5 2.5L8 3" stroke="#0a0b0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #1a1f2e', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
              <button
                className="btn-primary"
                disabled={!selectedId}
                onClick={() => setConfirmed(true)}
                style={{ opacity: selectedId ? 1 : 0.4, cursor: selectedId ? 'pointer' : 'not-allowed' }}
              >
                Confirm Winner
              </button>
            </div>
          </>
        )}

        {/* Step 2 — Show winners + call contract */}
        {confirmed && (
          <>
            <div style={{ padding: '1.5rem' }}>

              {/* Winner banner */}
              <div style={{
                background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)',
                padding: '1rem 1.25rem', marginBottom: '1.25rem',
                display: 'flex', alignItems: 'center', gap: '0.75rem',
              }}>
                <span style={{ fontSize: '1.5rem' }}>🏆</span>
                <div>
                  <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: '#f59e0b' }}>{selectedProject.projectName}</div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#64748b', marginTop: 2 }}>{selectedProject.teamName}</div>
                </div>
              </div>

              {/* Bettor list */}
              <div style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: '0.75rem' }}>
                Addresses to be paid ({winners.length})
              </div>

              {winners.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#1a1f2e', marginBottom: '1.25rem' }}>
                  {winners.map((address, i) => (
                    <div key={address} style={{
                      background: '#0a0b0f', padding: '0.75rem 1rem',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem',
                      animation: `fadeInUp 0.3s ${i * 0.05}s ease both`,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', minWidth: 0 }}>
                        <div style={{
                          width: 20, height: 20, background: 'rgba(245,158,11,0.1)',
                          border: '1px solid rgba(245,158,11,0.2)', borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                          <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.55rem', color: '#f59e0b' }}>{i + 1}</span>
                        </div>
                        <span style={{
                          fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#94a3b8',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }} title={address}>
                          {address.slice(0, 10)}…{address.slice(-6)}
                        </span>
                      </div>
                      <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem', color: '#34d399', flexShrink: 0 }}>
                        ${selectedProject.bettors[address].toFixed(2)}
                        <span style={{ fontFamily: 'DM Mono', fontWeight: 400, fontSize: '0.6rem', color: '#3f4757', marginLeft: 4 }}>USDC</span>
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#3f4757', textAlign: 'center', padding: '1.5rem', marginBottom: '1.25rem' }}>
                  No bettors on this project
                </div>
              )}

              {/* Tx status */}
              {txStatus === 'waiting' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.75rem 1rem', background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)', marginBottom: '1rem' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ animation: 'spin 1s linear infinite', flexShrink: 0 }}>
                    <path d="M13 7A6 6 0 1 1 7 1" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#f59e0b' }}>Waiting for wallet confirmation…</span>
                </div>
              )}

              {txStatus === 'pending' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.75rem 1rem', background: 'rgba(96,165,250,0.05)', border: '1px solid rgba(96,165,250,0.15)', marginBottom: '1rem' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ animation: 'spin 1s linear infinite', flexShrink: 0 }}>
                    <path d="M13 7A6 6 0 1 1 7 1" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#60a5fa' }}>Transaction submitted, waiting for confirmation…</div>
                    {txHash && (
                      <a
                        href={`https://sepolia.basescan.org/tx/${txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontFamily: 'DM Mono', fontSize: '0.62rem', color: '#3f4757', textDecoration: 'underline', marginTop: 2, display: 'block' }}
                      >
                        {txHash.slice(0, 16)}…{txHash.slice(-8)} ↗
                      </a>
                    )}
                  </div>
                </div>
              )}

              {txStatus === 'success' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.75rem 1rem', background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.2)', marginBottom: '1rem' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                    <circle cx="7" cy="7" r="6" stroke="#34d399" strokeWidth="1.3"/>
                    <path d="M4 7l2.5 2.5L10 5" stroke="#34d399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <div style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#34d399' }}>Winners paid successfully!</div>
                    {txHash && (
                      <a
                        href={`https://sepolia.basescan.org/tx/${txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontFamily: 'DM Mono', fontSize: '0.62rem', color: '#3f4757', textDecoration: 'underline', marginTop: 2, display: 'block' }}
                      >
                        View on Basescan ↗
                      </a>
                    )}
                  </div>
                </div>
              )}

              {txStatus === 'error' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.75rem 1rem', background: 'rgba(248,113,113,0.05)', border: '1px solid rgba(248,113,113,0.2)', marginBottom: '1rem' }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                    <circle cx="7" cy="7" r="6" stroke="#f87171" strokeWidth="1.3"/>
                    <path d="M7 4v4M7 9.5v.5" stroke="#f87171" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#f87171' }}>{txError}</span>
                </div>
              )}
            </div>

            <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #1a1f2e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
              <button
                className="btn-secondary"
                onClick={() => { setConfirmed(false); setTxStatus(null); setTxError(null); setTxHash(null) }}
                disabled={txStatus === 'waiting' || txStatus === 'pending'}
                style={{ opacity: (txStatus === 'waiting' || txStatus === 'pending') ? 0.4 : 1 }}
              >
                ← Back
              </button>

              {txStatus === 'success' ? (
                <button className="btn-primary" onClick={onClose}>Done</button>
              ) : (
                <button
                  className="btn-primary flex items-center gap-2"
                  onClick={callWin}
                  disabled={txStatus === 'waiting' || txStatus === 'pending' || winners.length === 0}
                  style={{ opacity: (txStatus === 'waiting' || txStatus === 'pending' || winners.length === 0) ? 0.4 : 1, cursor: (txStatus === 'waiting' || txStatus === 'pending') ? 'not-allowed' : 'pointer' }}
                >
                  {(txStatus === 'waiting' || txStatus === 'pending') ? (
                    <>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ animation: 'spin 1s linear infinite' }}>
                        <path d="M11 6A5 5 0 1 1 6 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      Processing…
                    </>
                  ) : (
                    <>🏆 Pay Winners</>
                  )}
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}

// ── Project Bettor List ───────────────────────────────────────────────────────

function ProjectBettors({ bettors }) {
  const entries = Object.entries(bettors)
  if (entries.length === 0) return null

  return (
    <div style={{ marginTop: '0.875rem', paddingTop: '0.875rem'}}>
      <div style={{ fontFamily: 'DM Mono', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: '0.5rem' }}>
        Bettors on this project
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {entries.map(([address, amount]) => (
          <div key={address} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
            <span style={{ fontFamily: 'DM Mono', fontSize: '0.68rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={address}>
              {address.slice(0, 8)}…{address.slice(-6)}
            </span>
            <span style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '0.75rem', color: '#34d399', flexShrink: 0 }}>
              ${amount.toFixed(2)} <span style={{ fontFamily: 'DM Mono', fontWeight: 400, fontSize: '0.6rem', color: '#3f4757' }}>USDC</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function ProjectListing() {
  const [projects, setProjects] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showWinnerModal, setShowWinnerModal] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  const hackathon = hackathons.find(h => h.id === Number(id))

  useEffect(() => {
    async function loadProjects() {
      const allProjects = await fetchProjects()
      setProjects(allProjects.filter(p => p.hackathonId === Number(id)))
    }
    loadProjects()
  }, [id])

  if (!hackathon) {
    return (
      <div style={{ minHeight: '100vh', background: '#0a0b0f' }}>
        <Navbar />
        <div style={{ textAlign: 'center', padding: '8rem 1.5rem' }}>
          <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.5rem', color: '#e2e8f0' }}>
            Hackathon not found
          </h2>
          <button className="btn-primary mt-4" onClick={() => navigate('/hackathons')}>
            Back to Listings
          </button>
        </div>
      </div>
    )
  }

  const handleAddProject = (formData) => {
    const newProject = {
      id: Date.now(),
      hackathonId: hackathon.id,
      projectName: formData.projectName,
      description: formData.description,
      teamName: formData.teamName,
    }
    setProjects(prev => [newProject, ...prev])
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0b0f' }}>
      <Navbar />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '3rem 1.5rem 5rem' }}>
        {/* Page Header */}
        <div style={{ marginBottom: '3rem' }}>
          <button
            onClick={() => navigate('/hackathons')}
            className="flex items-center gap-2 mb-5"
            style={{
              background: 'transparent', border: 'none', cursor: 'pointer',
              fontFamily: 'DM Mono', fontSize: '0.7rem', letterSpacing: '0.08em',
              textTransform: 'uppercase', color: '#64748b', padding: 0,
              transition: 'color 0.2s', animation: 'fadeInUp 0.4s ease both',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#f59e0b'}
            onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M10 6H2M5 2l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            All Hackathons
          </button>

          <div style={{ animation: 'fadeInUp 0.4s 0.05s ease both' }}>
            <div className="flex items-center gap-3 mb-3">
              <div style={{ width: 24, height: 1, background: '#f59e0b' }} />
              <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b' }}>
                Projects
              </span>
            </div>

            <h1 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.6rem, 4vw, 2.5rem)', letterSpacing: '-0.02em', color: '#e2e8f0', margin: '0 0 0.75rem', lineHeight: 1.1 }}>
              {hackathon.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <rect x="1" y="2" width="9" height="8" rx="1" stroke="#64748b" strokeWidth="1.2"/>
                  <path d="M1 5h9M4 1v2M7 1v2" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#64748b', letterSpacing: '0.04em' }}>{hackathon.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M5.5 1C3.567 1 2 2.567 2 4.5c0 2.7 3.5 5.5 3.5 5.5S9 7.2 9 4.5C9 2.567 7.433 1 5.5 1z" stroke="#64748b" strokeWidth="1.2"/>
                  <circle cx="5.5" cy="4.5" r="1.2" stroke="#64748b" strokeWidth="1.2"/>
                </svg>
                <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#64748b', letterSpacing: '0.04em' }}>{hackathon.location}</span>
              </div>
              <span style={{ fontFamily: 'DM Mono', fontSize: '0.7rem', color: '#64748b' }}>
                {projects.length} project{projects.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="divider mb-8" />

        <div className="project-betting-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2rem', alignItems: 'start' }}>

          {/* ── Left: Projects ── */}
          <div>
            <div className="flex items-center justify-between mb-6" style={{ animation: 'fadeInUp 0.4s 0.15s ease both' }}>
              <h2 style={{ fontFamily: 'Syne', fontWeight: 600, fontSize: '0.95rem', color: '#94a3b8', margin: 0 }}>
                All Submissions
              </h2>
              <div className="flex items-center gap-2">
                {/* Declare Winner button */}
                <button
                  className="btn-secondary flex items-center gap-2"
                  onClick={() => setShowWinnerModal(true)}
                  disabled={projects.length === 0}
                  style={{ opacity: projects.length === 0 ? 0.4 : 1 }}
                >
                  <span>🏆</span>
                  Declare Winner
                </button>
                <button
                  className="btn-primary flex items-center gap-2"
                  onClick={() => setShowModal(true)}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                  Add Project
                </button>
              </div>
            </div>

            {projects.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: '#1a1f2e' }}>
                {projects.map((project, i) => (
                  <div key={project.id} style={{ background: '#0a0b0f', padding: '1.5rem' }}>
                    <ProjectCard project={project} index={i} hackathonName={hackathon.name} />
                    {project.bettors && Object.keys(project.bettors).length > 0 && (
                      <ProjectBettors bettors={project.bettors} />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{
                border: '1px dashed #252a35', padding: '5rem 1rem',
                textAlign: 'center', animation: 'fadeIn 0.5s ease both',
              }}>
                <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.25rem', color: '#252a35', marginBottom: '0.75rem' }}>
                  No projects yet
                </div>
                <p style={{ fontFamily: 'DM Mono', fontSize: '0.72rem', color: '#3f4757', letterSpacing: '0.06em', marginBottom: '1.5rem' }}>
                  Be the first to submit for this hackathon
                </p>
                <button className="btn-primary" onClick={() => setShowModal(true)}>
                  Add First Project
                </button>
              </div>
            )}
          </div>

          {/* ── Right: Betting Pool Panel ── */}
          <div className="betting-panel-sticky" style={{ position: 'sticky', top: '5rem' }}>
            <div className="flex items-center gap-3 mb-4" style={{ animation: 'fadeInUp 0.4s 0.1s ease both' }}>
              <div style={{ width: 16, height: 1, background: '#f59e0b' }} />
              <span style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#f59e0b' }}>
                Live Wagering
              </span>
            </div>
            <BettingPoolPanel />
          </div>

        </div>
      </div>

      {/* Add Project Modal */}
      {showModal && (
        <AddProjectModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddProject}
          hackathonName={hackathon.name}
          hackathonId={hackathon.id}
          setProjects={setProjects}
        />
      )}

      {/* Declare Winner Modal */}
      {showWinnerModal && (
        <WinnerModal
          projects={projects}
          onClose={() => setShowWinnerModal(false)}
        />
      )}
    </div>
  )
}