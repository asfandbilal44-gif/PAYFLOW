import { useState } from 'react'
import { Save, Bell, ShieldCheck, UserRound, Building2, Check } from 'lucide-react'

const defaults = {
  name: 'Abdullah Bilal',
  business: 'PAYFLOW Demo',
  email: 'admin@payflow.demo',
  currency: 'USD',
  timezone: 'Asia/Karachi',
  emailAlerts: true,
  payoutAlerts: true,
  weeklyReport: false,
  twoFactor: false,
}

export default function Settings() {
  const [settings, setSettings] = useState(() => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem('payflow_settings') || '{}') } }
    catch { return defaults }
  })
  const [saved, setSaved] = useState(false)

  function update(key, value) {
    setSettings(current => ({ ...current, [key]: value }))
    setSaved(false)
  }

  function save() {
    localStorage.setItem('payflow_settings', JSON.stringify(settings))
    setSaved(true)
  }

  const inputClass = 'mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none focus:border-indigo-400'

  return (
    <div className="mx-auto max-w-5xl space-y-7 text-slate-100">
      <div>
        <p className="text-sm text-slate-400">Workspace preferences</p>
        <h1 className="mt-1 text-2xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your demo workspace and notification preferences.</p>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-400/10 p-2.5 text-indigo-400"><UserRound size={20} /></div>
          <div><h2 className="font-semibold">Profile information</h2><p className="text-xs text-slate-500">Your workspace administrator details</p></div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm text-slate-300">Full name<input className={inputClass} value={settings.name} onChange={e => update('name', e.target.value)} /></label>
          <label className="text-sm text-slate-300">Email address<input type="email" className={inputClass} value={settings.email} onChange={e => update('email', e.target.value)} /></label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-cyan-400/10 p-2.5 text-cyan-400"><Building2 size={20} /></div>
          <div><h2 className="font-semibold">Business preferences</h2><p className="text-xs text-slate-500">Configure your demo workspace</p></div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm text-slate-300">Business name<input className={inputClass} value={settings.business} onChange={e => update('business', e.target.value)} /></label>
          <label className="text-sm text-slate-300">Default currency<select className={inputClass} value={settings.currency} onChange={e => update('currency', e.target.value)}><option value="USD">USD — US Dollar</option><option value="EUR">EUR — Euro</option><option value="GBP">GBP — British Pound</option><option value="PKR">PKR — Pakistani Rupee</option></select></label>
          <label className="text-sm text-slate-300 sm:col-span-2">Timezone<select className={inputClass} value={settings.timezone} onChange={e => update('timezone', e.target.value)}><option value="Asia/Karachi">Asia/Karachi</option><option value="UTC">UTC</option><option value="America/New_York">America/New_York</option><option value="Europe/London">Europe/London</option></select></label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-amber-400/10 p-2.5 text-amber-400"><Bell size={20} /></div>
          <div><h2 className="font-semibold">Notifications</h2><p className="text-xs text-slate-500">Choose which demo alerts you want to see</p></div>
        </div>
        {[
          ['emailAlerts', 'Email notifications', 'Receive account activity summaries.'],
          ['payoutAlerts', 'Payout updates', 'Get notified about payout status changes.'],
          ['weeklyReport', 'Weekly report', 'Enable a weekly performance summary preference.'],
        ].map(([key, title, description]) => (
          <label key={key} className="flex cursor-pointer items-center justify-between gap-4 border-b border-slate-800 py-4 last:border-0">
            <span><span className="block text-sm font-medium">{title}</span><span className="mt-1 block text-xs text-slate-500">{description}</span></span>
            <input type="checkbox" checked={settings[key]} onChange={e => update(key, e.target.checked)} className="h-4 w-4 accent-indigo-500" />
          </label>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="rounded-xl bg-emerald-400/10 p-2.5 text-emerald-400"><ShieldCheck size={20} /></div>
          <div><h2 className="font-semibold">Security preferences</h2><p className="text-xs text-slate-500">Demo-only security controls</p></div>
        </div>
        <label className="flex cursor-pointer items-center justify-between gap-4">
          <span><span className="block text-sm font-medium">Two-step verification preference</span><span className="mt-1 block text-xs text-slate-500">This toggle stores a local demo preference only.</span></span>
          <input type="checkbox" checked={settings.twoFactor} onChange={e => update('twoFactor', e.target.checked)} className="h-4 w-4 accent-indigo-500" />
        </label>
      </section>

      <div className="flex flex-wrap items-center justify-end gap-3">
        {saved && <span className="inline-flex items-center gap-1 text-sm text-emerald-400"><Check size={16} /> Preferences saved</span>}
        <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5148ed]"><Save size={16} /> Save changes</button>
      </div>
      <p className="text-center text-xs text-slate-600">Preferences are stored in this browser for demonstration purposes.</p>
    </div>
  )
}
