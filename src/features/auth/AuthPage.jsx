import { useState } from 'react'
import {
  Command, Mail, Lock, Eye, EyeOff, ArrowRight,
  ShieldCheck, CheckCircle2, Sparkles
} from 'lucide-react'

export default function AuthPage({ onBack }) {
  const [mode, setMode] = useState('signin')
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const isSignup = mode === 'signup'

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  function switchMode(nextMode) {
    setMode(nextMode)
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#17152E] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#635BFF]/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />

        <a href="#" className="relative flex w-fit items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#635BFF]">
            <Command size={22} />
          </span>
          <span className="text-2xl font-bold tracking-tight">payflow.</span>
        </a>

        <div className="relative max-w-lg">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-violet-200">
            <Sparkles size={14} />
            YOUR BUSINESS, IN CONTROL
          </div>
          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
            Payments made
            <span className="block text-[#A9A3FF]">simple.</span>
            Business made smarter.
          </h1>
          <p className="mt-7 max-w-md text-base leading-8 text-slate-300">
            A clearer view of your payments, customers and business performance — all in one place.
          </p>

          <div className="mt-12 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.07] p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-sm font-bold">A workspace built for clarity</p>
              <p className="mt-1 text-xs text-slate-400">Manage your demo business dashboard.</p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          © 2026 PAYFLOW · Demo experience
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-[430px]">
          <a href="#" className="mb-12 flex w-fit items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#635BFF] text-white">
              <Command size={19} />
            </span>
            <span className="text-xl font-bold text-slate-900">payflow<span className="text-[#635BFF]">.</span></span>
          </a>

          <div className="mb-9">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-[#635BFF]">
              {isSignup ? 'GET STARTED' : 'WELCOME BACK'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {isSignup ? 'Create your account' : 'Sign in to PAYFLOW'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {isSignup
                ? 'Create a demo profile to explore the experience.'
                : 'Enter your details to access your demo workspace.'}
            </p>
          </div>

          <div className="mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`rounded-lg py-3 text-sm font-semibold transition ${!isSignup ? 'bg-white text-[#635BFF] shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`rounded-lg py-3 text-sm font-semibold transition ${isSignup ? 'bg-white text-[#635BFF] shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Sign up
            </button>
          </div>

          {submitted ? (
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
              <CheckCircle2 size={34} className="text-emerald-600" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Demo form submitted
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Your form interaction worked. This demonstration does not create an account or authenticate credentials.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 text-sm font-bold text-[#635BFF]"
              >
                Back to form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignup && (
                <div>
                  <label htmlFor="auth-name" className="mb-2 block text-xs font-semibold text-slate-700">Full name</label>
                  <input
                    id="auth-name"
                    name="name"
                    required
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your full name"
                    autoComplete="name"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#635BFF] focus:ring-4 focus:ring-[#635BFF]/10"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="mb-2 block text-xs font-semibold text-slate-700">Email address</label>
                <div className="relative">
                  <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#635BFF] focus:ring-4 focus:ring-[#635BFF]/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-password" className="mb-2 block text-xs font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={form.password}
                    onChange={updateField}
                    placeholder="At least 8 characters"
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#635BFF] focus:ring-4 focus:ring-[#635BFF]/10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {!isSignup && (
                <div className="flex justify-end">
                  <span className="text-xs font-semibold text-slate-400">Demo access only</span>
                </div>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#635BFF] text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-[#5148E5] active:scale-[.99]"
              >
                {isSignup ? 'Create demo account' : 'Sign in to demo'}
                <ArrowRight size={17} />
              </button>
            </form>
          )}

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            Demo interface only. Do not enter real passwords or sensitive account information.
          </p>

          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="mt-6 w-full text-center text-xs font-semibold text-slate-500 transition hover:text-[#635BFF]"
            >
              Back to dashboard
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
