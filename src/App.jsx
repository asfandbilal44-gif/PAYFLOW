import { lazy, Suspense, useState } from 'react'
import {
  LayoutDashboard, ArrowLeftRight, Users, Package,
  ChartNoAxesCombined, Wallet, Settings, CircleHelp,
  Menu, X, Bell, Search, ChevronDown, Command, Sparkles,
  LogIn
} from 'lucide-react'

const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const Transactions = lazy(() => import('./features/transactions/Transactions.jsx'))
const Customers = lazy(() => import('./features/customers/Customers.jsx'))
const Products = lazy(() => import('./features/products/Products.jsx'))
const Analytics = lazy(() => import('./features/analytics/Analytics.jsx'))
const Payouts = lazy(() => import('./features/payouts/Payouts.jsx'))
const SettingsPage = lazy(() => import('./features/settings/Settings.jsx'))
const HelpCenter = lazy(() => import('./features/help/HelpCenter.jsx'))
const AuthPage = lazy(() => import('./features/auth/AuthPage.jsx'))

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Transactions', icon: ArrowLeftRight },
  { label: 'Customers', icon: Users },
  { label: 'Products', icon: Package },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Payouts', icon: Wallet },
]

function Sidebar({ activePage, setActivePage, open, setOpen, onSignIn }) {
  return (
    <>
      {open && <button aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col overflow-y-auto border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#635BFF] text-white shadow-lg shadow-indigo-200"><Command size={20} /></span>
            <span className="text-[21px] font-bold tracking-tight text-slate-900">payflow<span className="text-[#635BFF]">.</span></span>
          </a>
          <button onClick={() => setOpen(false)} aria-label="Close sidebar" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><X size={19} /></button>
        </div>

        <div className="px-4 pt-7">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</p>
          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button key={label} onClick={() => { setActivePage(label); setOpen(false) }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold transition ${activePage === label ? 'bg-[#635BFF]/[.09] text-[#635BFF]' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
                <Icon size={18} />{label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Preferences</p>
          <button onClick={() => { setActivePage('Settings'); setOpen(false) }} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-slate-500 hover:bg-slate-50"><Settings size={18} />Settings</button>
          <button onClick={() => { setActivePage('Help center'); setOpen(false) }} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-slate-500 hover:bg-slate-50"><CircleHelp size={18} />Help center</button>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#635BFF] to-[#8B5CF6] p-4 text-white">
            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/20"><Sparkles size={17} /></div>
            <p className="text-sm font-bold">Upgrade your workflow</p>
            <p className="mt-1 text-[11px] leading-5 text-white/75">Explore tools to help your business grow.</p>
            <button onClick={() => setActivePage('Products')} className="mt-4 w-full rounded-lg bg-white py-2 text-xs font-bold text-[#635BFF]">Explore features</button>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">AB</div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-slate-800">Abdullah Bilal</p>
              <p className="text-[10px] text-slate-400">Workspace admin</p>
            </div>
            <button onClick={onSignIn} aria-label="Sign in" title="Sign in or sign up" className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-[#635BFF]">
              <LogIn size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

function Header({ activePage, setOpen, onSignIn }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu size={20} /></button>
        <div>
          <p className="text-[11px] text-slate-400">Workspace / <span className="font-semibold text-slate-600">{activePage}</span></p>
          <h1 className="mt-0.5 text-lg font-bold text-slate-900">{activePage}</h1>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <label className="hidden h-10 w-56 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 md:flex">
          <Search size={15} className="text-slate-400" />
          <input placeholder="Search anything..." className="w-full bg-transparent text-xs outline-none" />
        </label>
        <button aria-label="Notifications" onClick={() => alert('No new notifications in this demo.')} className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500"><Bell size={17} /></button>
        <button onClick={onSignIn} aria-label="Open account sign in" title="Sign in or sign up" className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 transition hover:ring-2 hover:ring-indigo-200">AB</button>
        <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
      </div>
    </header>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAuth, setShowAuth] = useState(false)

  if (showAuth) {
    return (
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center text-sm text-slate-500">Loading PAYFLOW...</div>}>
        <AuthPage onBack={() => setShowAuth(false)} />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <Sidebar activePage={activePage} setActivePage={setActivePage} open={menuOpen} setOpen={setMenuOpen} onSignIn={() => setShowAuth(true)} />
      <div className="min-h-screen lg:pl-[260px]">
        <Header activePage={activePage} setOpen={setMenuOpen} onSignIn={() => setShowAuth(true)} />
        <main>
          <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-500">Loading PAYFLOW...</div>}>
            {activePage === 'Overview' ? <Dashboard activePage="Overview" /> :
              activePage === 'Transactions' ? <Transactions /> :
              activePage === 'Customers' ? <Customers /> :
              activePage === 'Products' ? <Products /> :
              activePage === 'Analytics' ? <Analytics /> :
              activePage === 'Payouts' ? <Payouts /> :
              activePage === 'Settings' ? <SettingsPage /> :
              activePage === 'Help center' ? <HelpCenter /> :
              <Dashboard activePage={activePage} />}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
