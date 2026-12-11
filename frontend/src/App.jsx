import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RequireAuth from './components/RequireAuth'
import Home from './pages/Home'
import Skills from './pages/Skills'
import Jobs from './pages/Jobs'
import PostJob from './pages/PostJob'
import Search from './pages/Search'
import Category from './pages/Category'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import JobDetail from './pages/JobDetail'
import NotFound from './pages/NotFound'

export default function App() {
  const [lang, setLang] = useState(
    () => localStorage.getItem('skillfit_lang') || 'en'
  )

  const handleLang = (next) => {
    setLang(next)
    localStorage.setItem('skillfit_lang', next)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar lang={lang} setLang={handleLang} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/skills" element={<Skills lang={lang} />} />
          <Route path="/jobs" element={<Jobs lang={lang} />} />
          <Route path="/jobs/:id" element={<JobDetail lang={lang} />} />
          <Route path="/jobs/new" element={<RequireAuth><PostJob lang={lang} /></RequireAuth>} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard lang={lang} /></RequireAuth>} />
          <Route path="/profile" element={<RequireAuth><Profile lang={lang} /></RequireAuth>} />
          <Route path="/admin" element={<RequireAuth role="admin"><AdminDashboard /></RequireAuth>} />
          <Route path="/search" element={<Search lang={lang} />} />
          <Route path="/category/:id" element={<Category lang={lang} />} />
          <Route path="/login" element={<Login lang={lang} />} />
          <Route path="*" element={<NotFound lang={lang} />} />
        </Routes>
      </main>
      <Footer lang={lang} />
    </div>
  )
}
