import { useState, useEffect } from 'react'
import { fetchProjects, saveProjects } from '../api/jsonbin'

export default function AddProjectModal({ onClose, onAdd, hackathonName, hackathonId, setProjects }) {
  const [form, setForm] = useState({
    projectName: '',
    description: '',
    teamName: '',
  })
  const [errors, setErrors] = useState({})

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const validate = () => {
    const errs = {}
    if (!form.projectName.trim()) errs.projectName = 'Project name is required'
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.teamName.trim()) errs.teamName = 'Team name is required'
    return errs
  }

  const handleSubmit = () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    onAdd(form)
    onClose()
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }
const handleAddProject = async (formData) => {
  const newProject = {
    id: Date.now(),
    hackathonId: hackathonId,
    projectName: formData.projectName,
    description: formData.description,
    teamName: formData.teamName,
  }

  const allProjects = await fetchProjects()

  const updated = [newProject, ...allProjects]

  await saveProjects(updated)

  // setProjects(prev => [newProject, ...prev])
      onAdd(form)
    onClose()
}

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)', animation: 'fadeIn 0.2s ease' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div
        style={{
          background: '#111318',
          border: '1px solid #252a35',
          width: '100%',
          maxWidth: 520,
          animation: 'fadeInUp 0.3s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* Modal Header */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #1a1f2e' }} className="flex items-center justify-between">
          <div>
            <div style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#64748b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
              New Project
            </div>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: '#e2e8f0', margin: 0 }}>
              Add to {hackathonName}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: '1px solid #252a35',
              color: '#64748b',
              width: 32,
              height: 32,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#f59e0b'; e.currentTarget.style.color = '#f59e0b' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#252a35'; e.currentTarget.style.color = '#64748b' }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Project Name */}
          <div>
            <label className="input-label">Project Name</label>
            <input
              className="input-field"
              type="text"
              placeholder="e.g. NeuralDraft"
              value={form.projectName}
              onChange={e => handleChange('projectName', e.target.value)}
            />
            {errors.projectName && (
              <p style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#f87171', marginTop: '0.4rem' }}>
                {errors.projectName}
              </p>
            )}
          </div>

          {/* Team Name */}
          <div>
            <label className="input-label">Team Name</label>
            <input
              className="input-field"
              type="text"
              placeholder="e.g. The Promptless Gang"
              value={form.teamName}
              onChange={e => handleChange('teamName', e.target.value)}
            />
            {errors.teamName && (
              <p style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#f87171', marginTop: '0.4rem' }}>
                {errors.teamName}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="input-label">Description</label>
            <textarea
              className="input-field"
              rows={4}
              placeholder="Describe your project in a few sentences..."
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
              style={{ resize: 'vertical', minHeight: 96 }}
            />
            {errors.description && (
              <p style={{ fontFamily: 'DM Mono', fontSize: '0.65rem', color: '#f87171', marginTop: '0.4rem' }}>
                {errors.description}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #1a1f2e' }} className="flex items-center justify-end gap-3">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={() => handleAddProject(form)}>
            Add Project
          </button>
        </div>
      </div>
    </div>
  )
}
