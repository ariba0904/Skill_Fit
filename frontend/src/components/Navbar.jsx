// [api-patched]
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Search, User, UserRound, Briefcase, Clock } from 'lucide-react'
import { useCategories } from '../context/CategoriesContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const CATEGORIES = useCategories()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  const t = (en, bn) => (lang === 'bn' ? bn : en)

  return (
    <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur border-b border-cream-300/50">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-full bg-forest-600 flex items-center justify-center shadow-soft">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-display font-bold text-forest-800 tracking-tight">
                SkillFit
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-forest-500">
                Learn · Teach · Work
              </span>
            </div>
          </Link>

          {/* Search (desktop) */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-forest-400" />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && q.trim()) navigate('/search?q=' + encodeURIComponent(q.trim()))
                }}
                placeholder={t('Search skills or jobs...', 'স্কিল বা কাজ খুঁজুন...')}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-cream-300 text-sm text-forest-800 placeholder:text-forest-400 focus:outline-none focus:ring-2 focus:ring-forest-500/30 focus:border-forest-400"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-forest-200 text-forest-700 hover:bg-forest-50 transition"
            >
              <span className={lang === 'en' ? 'text-forest-800' : 'text-forest-400'}>EN</span>
              <span className="text-forest-300">|</span>
              <span className={lang === 'bn' ? 'text-forest-800' : 'text-forest-400'}>বাংলা</span>
            </button>

            {user ? (
              <>
                <span
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gold-500/15 text-gold-600"
                  title={t('Time Credits', 'টাইম ক্রেডিট')}
                >
                  <Clock className="w-3.5 h-3.5" />
                  {user.timeCredits}
                </span>
                <Link
                  to="/profile"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-forest-700 hover:bg-forest-50 transition"
                >
                  <UserRound className="w-4 h-4" />
                  {t('Profile', 'প্রোফাইল')}
                </Link>
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-forest-700 hover:bg-forest-50 transition"
                >
                  {t('User Panel', 'ইউজার প্যানেল')}
                </Link>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-forest-700 hover:bg-forest-50 transition"
                  >
                    {t('Admin Panel', 'অ্যাডমিন প্যানেল')}
                  </Link>
                )}
                <span className="hidden md:inline text-sm font-medium text-forest-700">
                  {user.name.split(' ')[0]}
                </span>
                <button
                  onClick={() => { logout(); navigate('/') }}
                  className="btn-secondary text-xs sm:text-sm px-4 py-2"
                >
                  {t('Logout', 'লগআউট')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-forest-700 hover:bg-forest-50 transition"
                >
                  <User className="w-4 h-4" />
                  {t('Login', 'লগইন')}
                </Link>

                <Link to="/login" className="btn-primary text-xs sm:text-sm px-4 py-2">
                  {t('Get Started', 'শুরু করুন')}
                </Link>
              </>
            )}

            <button
              className="md:hidden p-2 rounded-lg hover:bg-cream-200"
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Category nav */}
      <div className="hidden md:block border-t border-cream-200/80 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1 overflow-x-auto py-2.5 scrollbar-hide">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition ${
                  isActive
                    ? 'text-forest-700 border-b-2 border-gold-500 rounded-none'
                    : 'text-forest-600 hover:text-forest-800'
                }`
              }
            >
              {t('Home', 'হোম')}
            </NavLink>
            <NavLink
              to="/skills"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition ${
                  isActive ? 'text-forest-700 border-b-2 border-gold-500 rounded-none' : 'text-forest-600 hover:text-forest-800'
                }`
              }
            >
              {t('Skill Exchange', 'স্কিল এক্সচেঞ্জ')}
            </NavLink>
            <NavLink
              to="/jobs"
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition ${
                  isActive ? 'text-forest-700 border-b-2 border-gold-500 rounded-none' : 'text-forest-600 hover:text-forest-800'
                }`
              }
            >
              {t('Quick Jobs', 'কুইক জব')}
            </NavLink>
            {CATEGORIES.slice(0, 5).map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.id}`}
                className="px-3 py-1.5 text-sm text-forest-600 hover:text-forest-800 whitespace-nowrap transition"
              >
                {lang === 'bn' ? c.nameBn : c.nameEn}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-cream-200 bg-cream-50 px-4 py-4 space-y-1">
          <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-800 font-medium hover:bg-cream-200">
            {t('Home', 'হোম')}
          </Link>
          <Link to="/skills" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-700 hover:bg-cream-200">
            {t('Skill Exchange', 'স্কিল এক্সচেঞ্জ')}
          </Link>
          <Link to="/jobs" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-700 hover:bg-cream-200">
            {t('Quick Jobs', 'কুইক জব')}
          </Link>
          {user && (
            <Link to="/profile" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-700 hover:bg-cream-200 font-medium">
              {t('My Profile', 'আমার প্রোফাইল')}
            </Link>
          )}
          {user && (
            <Link to="/dashboard" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-700 hover:bg-cream-200 font-medium">
              {t('User Panel', 'ইউজার প্যানেল')}
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-lg text-forest-700 hover:bg-cream-200 font-medium">
              {t('Admin Panel', 'অ্যাডমিন প্যানেল')}
            </Link>
          )}
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.id}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-forest-600 hover:bg-cream-200"
            >
              {lang === 'bn' ? c.nameBn : c.nameEn}
            </Link>
          ))}
          <button
            onClick={() => { setLang(lang === 'en' ? 'bn' : 'en'); setOpen(false) }}
            className="mt-2 px-3 py-2 text-sm font-semibold text-forest-700"
          >
            {lang === 'en' ? 'বাংলা' : 'English'}
          </button>
        </div>
      )}
    </header>
  )
}
