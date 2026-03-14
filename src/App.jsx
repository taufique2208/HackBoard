import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import HackathonListing from './pages/HackathonListing'
import ProjectListing from './pages/ProjectListing'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hackathons" element={<HackathonListing />} />
      <Route path="/hackathons/:id/projects" element={<ProjectListing />} />
    </Routes>
  )
}
