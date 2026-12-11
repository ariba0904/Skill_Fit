import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Briefcase } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { inputCls } from '../lib/ui'

export default function Login({ lang }) {
  const t = (en, bn) => (lang === 'bn' ? bn : en)
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = params.get('next') || '/dashboard'

  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', location: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
      } else {
        await register({
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone || undefined,
          location: form.location || undefined,
        })
      }
      navigate(next, { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  const isLogin = mode === 'login'

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-forest-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft">
            <Briefcase className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold text-forest-800">
            {t('Welcome to SkillFit', 'SkillFit এ স্বাগতম')}
          </h1>
          <p className="text-forest-600 mt-2 text-sm">
            {isLogin
              ? t('Login to learn, teach or find work', 'শিখতে, শেখাতে বা কাজ খুঁজতে লগইন করুন')
              : t('Create an account and get 2 free Time Credits', 'অ্যাকাউন্ট খুলুন এবং ২ টাইম ক্রেডিট ফ্রি পান')}
          </p>
        </div>

        <div className="card p-8">
          <form className="space-y-4" onSubmit={submit}>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-forest-700 mb-1.5">{t('Full name', 'পুরো নাম')}</label>
                <input type="text" required className={inputCls} value={form.name} onChange={set('name')} />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-forest-700 mb-1.5">{t('Email', 'ইমেইল')}</label>
              <input type="email" required className={inputCls} placeholder="you@example.com" value={form.email} onChange={set('email')} />
            </div>
            <div>
              <label className="block text-sm font-medium text-forest-700 mb-1.5">{t('Password', 'পাসওয়ার্ড')}</label>
              <input type="password" required minLength={6} className={inputCls} placeholder="••••••••" value={form.password} onChange={set('password')} />
            </div>
            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-forest-700 mb-1.5">{t('Phone (optional)', 'ফোন (ঐচ্ছিক)')}</label>
                  <input type="tel" className={inputCls} value={form.phone} onChange={set('phone')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-700 mb-1.5">{t('Address / Location (optional)', 'ঠিকানা / অবস্থান (ঐচ্ছিক)')}</label>
                  <input type="text" className={inputCls} placeholder="Agrabad, Chittagong" value={form.location} onChange={set('location')} />
                </div>
              </>
            )}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
              {busy ? '...' : isLogin ? t('Login', 'লগইন') : t('Create account', 'অ্যাকাউন্ট খুলুন')}
            </button>
          </form>

          <p className="text-center text-sm text-forest-500 mt-6">
            {isLogin ? t("Don't have an account?", 'অ্যাকাউন্ট নেই?') : t('Already have an account?', 'আগেই অ্যাকাউন্ট আছে?')}{' '}
            <button
              type="button"
              onClick={() => { setMode(isLogin ? 'register' : 'login'); setError('') }}
              className="text-forest-700 font-semibold hover:underline"
            >
              {isLogin ? t('Register', 'রেজিস্টার') : t('Login', 'লগইন')}
            </button>
          </p>
        </div>

        <p className="text-center text-sm text-forest-500 mt-6">
          <Link to="/" className="hover:text-forest-700 underline">{t('Back to Home', 'হোমে ফিরে যান')}</Link>
        </p>
      </div>
    </div>
  )
}