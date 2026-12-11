import { useEffect, useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  FileText,
  LockKeyhole,
  Save,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { inputCls } from '../lib/ui'

export default function Profile({ lang }) {
  const t = (en, bn) => (lang === 'bn' ? bn : en)
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: user?.location || '',
    bio: user?.bio || '',
  })
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      location: user?.location || '',
      bio: user?.bio || '',
    })
  }, [user?.id, user?.name, user?.email, user?.phone, user?.location, user?.bio])

  const setField = (key) => (event) => {
    setForm((previous) => ({ ...previous, [key]: event.target.value }))
    setSuccess('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setBusy(true)

    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        bio: form.bio.trim(),
      }
      if (currentPassword) payload.currentPassword = currentPassword
      if (newPassword) payload.newPassword = newPassword

      const updated = await updateProfile(payload)
      setForm({
        name: updated.name || '',
        email: updated.email || '',
        phone: updated.phone || '',
        location: updated.location || '',
        bio: updated.bio || '',
      })
      setCurrentPassword('')
      setNewPassword('')
      setSuccess(t('Your profile has been updated successfully.', 'আপনার প্রোফাইল সফলভাবে আপডেট হয়েছে।'))
    } catch (err) {
      setError(err.message || t('Could not update your profile.', 'প্রোফাইল আপডেট করা যায়নি।'))
    } finally {
      setBusy(false)
    }
  }

  const initials = (form.name || user?.name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-600">
          {t('Account settings', 'অ্যাকাউন্ট সেটিংস')}
        </p>
        <h1 className="section-title mt-2">{t('My Profile', 'আমার প্রোফাইল')}</h1>
        <p className="section-sub">
          {t('View and update the information connected to your SkillFit account.', 'আপনার SkillFit অ্যাকাউন্টের তথ্য দেখুন এবং প্রয়োজন অনুযায়ী পরিবর্তন করুন।')}
        </p>
      </div>

      <div className="grid lg:grid-cols-[0.78fr_1.5fr] gap-6 items-start">
        <aside className="card p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-forest-600 text-white flex items-center justify-center text-xl font-bold shadow-soft">
              {initials}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-display font-bold text-forest-800 break-words">{user?.name}</h2>
              <p className="text-sm text-forest-500 break-all">{user?.email}</p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-cream-200 space-y-4">
            <div className="flex items-start gap-3 text-sm text-forest-600">
              <Mail className="w-4 h-4 mt-0.5 shrink-0 text-forest-500" />
              <span className="break-all">{user?.email}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-forest-600">
              <Phone className="w-4 h-4 mt-0.5 shrink-0 text-forest-500" />
              <span>{user?.phone || t('No phone number added', 'ফোন নম্বর যোগ করা হয়নি')}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-forest-600">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-forest-500" />
              <span>{user?.location || t('No address added', 'ঠিকানা যোগ করা হয়নি')}</span>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-forest-50 border border-forest-100 p-4">
            <div className="flex items-center gap-2 text-forest-700 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4" />
              {t('Your account is protected', 'আপনার অ্যাকাউন্ট সুরক্ষিত')}
            </div>
            <p className="text-xs leading-5 text-forest-600 mt-2">
              {t('Your password is securely hashed before it is stored. Enter your current password before changing your email or password.', 'আপনার পাসওয়ার্ড নিরাপদভাবে সংরক্ষণ করা হয়। ইমেইল বা পাসওয়ার্ড পরিবর্তনের আগে বর্তমান পাসওয়ার্ড দিতে হবে।')}
            </p>
          </div>
        </aside>

        <form className="card p-6 sm:p-8 space-y-7" onSubmit={submit}>
          <section>
            <div className="flex items-center gap-2 mb-5">
              <UserRound className="w-5 h-5 text-forest-600" />
              <h2 className="text-lg font-display font-bold text-forest-800">
                {t('Personal information', 'ব্যক্তিগত তথ্য')}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="profile-name" className="block text-sm font-medium text-forest-700 mb-1.5">{t('Full name', 'পুরো নাম')}</label>
                <input id="profile-name" type="text" required maxLength={80} className={inputCls} value={form.name} onChange={setField('name')} />
              </div>
              <div>
                <label htmlFor="profile-email" className="block text-sm font-medium text-forest-700 mb-1.5">{t('Email address', 'ইমেইল ঠিকানা')}</label>
                <input id="profile-email" type="email" required maxLength={191} className={inputCls} value={form.email} onChange={setField('email')} />
              </div>
              <div>
                <label htmlFor="profile-phone" className="block text-sm font-medium text-forest-700 mb-1.5">{t('Mobile number', 'মোবাইল নম্বর')}</label>
                <input id="profile-phone" type="tel" maxLength={40} className={inputCls} placeholder="01XXXXXXXXX" value={form.phone} onChange={setField('phone')} />
              </div>
              <div>
                <label htmlFor="profile-location" className="block text-sm font-medium text-forest-700 mb-1.5">{t('Address / Location', 'ঠিকানা / অবস্থান')}</label>
                <input id="profile-location" type="text" maxLength={191} className={inputCls} placeholder={t('Your area, city or full address', 'আপনার এলাকা, শহর বা ঠিকানা')} value={form.location} onChange={setField('location')} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="profile-bio" className="block text-sm font-medium text-forest-700 mb-1.5">
                  <span className="inline-flex items-center gap-1.5"><FileText className="w-4 h-4" />{t('About you (optional)', 'আপনার সম্পর্কে (ঐচ্ছিক)')}</span>
                </label>
                <textarea id="profile-bio" rows={4} maxLength={500} className={`${inputCls} resize-y`} placeholder={t('Write a little about yourself, your skills or interests...', 'নিজের সম্পর্কে, দক্ষতা বা আগ্রহ নিয়ে কিছু লিখুন...')} value={form.bio} onChange={setField('bio')} />
                <p className="text-xs text-forest-400 text-right mt-1">{form.bio.length}/500</p>
              </div>
            </div>
          </section>

          <div className="border-t border-cream-200" />

          <section>
            <div className="flex items-center gap-2 mb-2">
              <LockKeyhole className="w-5 h-5 text-forest-600" />
              <h2 className="text-lg font-display font-bold text-forest-800">
                {t('Account security', 'অ্যাকাউন্ট নিরাপত্তা')}
              </h2>
            </div>
            <p className="text-sm text-forest-500 mb-4">
              {t('Current password is required only when changing your email or password.', 'শুধু ইমেইল বা পাসওয়ার্ড পরিবর্তন করলেই বর্তমান পাসওয়ার্ড দিতে হবে।')}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="current-password" className="block text-sm font-medium text-forest-700 mb-1.5">{t('Current password', 'বর্তমান পাসওয়ার্ড')}</label>
                <input id="current-password" type="password" autoComplete="current-password" className={inputCls} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
              </div>
              <div>
                <label htmlFor="new-password" className="block text-sm font-medium text-forest-700 mb-1.5">{t('New password (optional)', 'নতুন পাসওয়ার্ড (ঐচ্ছিক)')}</label>
                <input id="new-password" type="password" minLength={6} autoComplete="new-password" className={inputCls} placeholder={t('At least 6 characters', 'কমপক্ষে ৬ অক্ষর')} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </div>
            </div>
          </section>

          {error && (
            <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-100 text-red-700 p-3 text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}
            </div>
          )}
          {success && (
            <div role="status" className="flex items-start gap-2 rounded-xl bg-green-50 border border-green-100 text-green-700 p-3 text-sm">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />{success}
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
            <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
              <Save className="w-4 h-4" />
              {busy ? t('Saving...', 'সংরক্ষণ হচ্ছে...') : t('Save changes', 'পরিবর্তন সংরক্ষণ করুন')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
