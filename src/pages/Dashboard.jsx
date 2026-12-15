import { useMemo, useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, CreditCard, Users, Wallet, TrendingUp, CheckCircle2, Clock3, XCircle, Plus, X } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'

const weekly = [
  { day: 'Mon', revenue: 4200, previous: 3100 },
  { day: 'Tue', revenue: 5800, previous: 3900 },
  { day: 'Wed', revenue: 4600, previous: 4200 },
  { day: 'Thu', revenue: 7600, previous: 5100 },
  { day: 'Fri', revenue: 6500, previous: 4700 },
  { day: 'Sat', revenue: 9100, previous: 5900 },
  { day: 'Sun', revenue: 8200, previous: 6400 },
]

const monthly = [
  { day: 'Week 1', revenue: 18500, previous: 14200 },
  { day: 'Week 2', revenue: 24200, previous: 16800 },
  { day: 'Week 3', revenue: 21300, previous: 19400 },
  { day: 'Week 4', revenue: 32700, previous: 23100 },
]

const transactions = [
  { name: 'Olivia Rhye', email: 'olivia@example.com', initials: 'OR', color: 'bg-violet-100 text-violet-700', date: 'Today, 10:42 AM', amount: '$1,240.00', status: 'Succeeded', method: 'Visa â€¢â€¢â€¢â€¢ 4242' },
  { name: 'Phoenix Baker', email: 'phoenix@example.com', initials: 'PB', color: 'bg-amber-100 text-amber-700', date: 'Today, 09:18 AM', amount: '$850.00', status: 'Succeeded', method: 'Mastercard â€¢â€¢â€¢â€¢ 8210' },
  { name: 'Lana Steiner', email: 'lana@example.com', initials: 'LS', color: 'bg-pink-100 text-pink-700', date: 'Today, 08:35 AM', amount: '$2,400.00', status: 'Pending', method: 'Visa â€¢â€¢â€¢â€¢ 1092' },
  { name: 'Demi Wilkinson', email: 'demi@example.com', initials: 'DW', color: 'bg-blue-100 text-blue-700', date: 'Yesterday', amount: '$320.00', status: 'Succeeded', method: 'Visa â€¢â€¢â€¢â€¢ 5531' },
  { name: 'Candice Wu', email: 'candice@example.com', initials: 'CW', color: 'bg-emerald-100 text-emerald-700', date: 'Yesterday', amount: '$670.00', status: 'Failed', method: 'Mastercard â€¢â€¢â€¢â€¢ 9021' },
]

const stats = [
  { label: 'Total revenue', value: '$48,294.00', change: '+12.8%', icon: Wallet, positive: true, note: 'vs. previous period' },
  { label: 'Successful payments', value: '1,284', change: '+8.2%', icon: CreditCard, positive: true, note: 'vs. previous period' },
  { label: 'New customers', value: '356', change: '+5.4%', icon: Users, positive: true, note: 'vs. previous period' },
  { label: 'Average order value', value: '$37.61', change: '-2.1%', icon: TrendingUp, positive: false, note: 'vs. previous period' },
]

function StatCard({ item }) {
  const Icon = item.icon
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500">{item.label}</span>
        <span className="rounded-xl bg-indigo-50 p-2.5 text-[#635BFF]"><Icon size={18} /></span>
      </div>
      <p className="mt-5 text-[25px] font-bold tracking-tight text-slate-900">{item.value}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] font-bold ${item.positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
          {item.positive ? <ArrowUpRight size={12} /> : <ArrowDownLeft size={12} />}{item.change}
        </span>
        <span className="text-[10px] text-slate-400">{item.note}</span>
      </div>
    </article>
  )
}

function RevenueChart() {
  const [period, setPeriod] = useState('7 days')
  const data = useMemo(() => period === '30 days' ? monthly : weekly, [period])
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h3 className="text-sm font-bold text-slate-900">Revenue overview</h3><p className="mt-1 text-xs text-slate-400">Compare your revenue performance</p></div>
        <select value={period} onChange={e => setPeriod(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 outline-none focus:border-indigo-400">
          <option>7 days</option><option>30 days</option>
        </select>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <div><p className="text-[10px] text-slate-400">Total revenue</p><p className="mt-1 text-2xl font-bold text-slate-900">$48,294</p></div>
        <span className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">+12.8%</span>
      </div>
      <div className="mt-6 h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
            <defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#635BFF" stopOpacity={0.22} /><stop offset="95%" stopColor="#635BFF" stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid stroke="#F0F1F5" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10 }} tickFormatter={v => '$' + (v / 1000) + 'k'} />
            <Tooltip formatter={v => ['$' + Number(v).toLocaleString(), 'Revenue']} contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }} />
            <Area type="monotone" dataKey="previous" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
            <Area type="monotone" dataKey="revenue" stroke="#635BFF" strokeWidth={2.5} fill="url(#revenueFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-5 text-[10px] text-slate-400"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#635BFF]" /> Current period</span><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-slate-300" /> Previous period</span></div>
    </section>
  )
}

function RecentTransactions() {
  const [filter, setFilter] = useState('All')
  const filtered = transactions.filter(t => filter === 'All' || t.status === filter)
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 sm:px-6">
        <div><h3 className="text-sm font-bold text-slate-900">Recent transactions</h3><p className="mt-1 text-xs text-slate-400">Your latest payment activity Â· Demo data</p></div>
        <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-600 outline-none"><option>All</option><option>Succeeded</option><option>Pending</option><option>Failed</option></select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-slate-50/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400"><tr><th className="px-6 py-3">Customer</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Payment method</th><th className="px-4 py-3">Status</th><th className="px-6 py-3 text-right">Amount</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(t => <tr key={t.email} className="transition hover:bg-slate-50/70">
              <td className="px-6 py-4"><div className="flex items-center gap-3"><span className={`flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold ${t.color}`}>{t.initials}</span><div><p className="text-xs font-semibold text-slate-800">{t.name}</p><p className="mt-0.5 text-[10px] text-slate-400">{t.email}</p></div></div></td>
              <td className="px-4 py-4 text-[11px] text-slate-500">{t.date}</td><td className="px-4 py-4 text-[11px] text-slate-500">{t.method}</td>
              <td className="px-4 py-4"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${t.status === 'Succeeded' ? 'bg-emerald-50 text-emerald-700' : t.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{t.status === 'Succeeded' ? <CheckCircle2 size={11} /> : t.status === 'Pending' ? <Clock3 size={11} /> : <XCircle size={11} />}{t.status}</span></td>
              <td className="px-6 py-4 text-right text-xs font-bold text-slate-800">{t.amount}</td>
            </tr>)}
            {filtered.length === 0 && <tr><td colSpan="5" className="p-8 text-center text-xs text-slate-400">No transactions found.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="border-t border-slate-100 px-6 py-3"><button className="text-xs font-bold text-[#635BFF] hover:underline">View all transactions â†’</button></div>
    </section>
  )
}

export default function Dashboard({ activePage }) {
  const [paymentOpen, setPaymentOpen] = useState(false)
  const [paymentCreated, setPaymentCreated] = useState(null)

  function handlePaymentSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const amount = Number(formData.get('amount'))

    if (!Number.isFinite(amount) || amount <= 0) return

    setPaymentCreated({
      name: formData.get('name'),
      email: formData.get('email'),
      amount: amount.toFixed(2),
      description: formData.get('description'),
    })
  }

  return (
    <div className="mx-auto max-w-[1440px] p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> LIVE DEMO WORKSPACE</div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">Good afternoon, Abdullah <span>âœ¦</span></h2>
          <p className="mt-1.5 text-sm text-slate-500">Here's what's happening with your business today.</p>
        </div>
        <button onClick={() => { setPaymentCreated(null); setPaymentOpen(true) }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#635BFF] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-[#5148e5]"><Plus size={16} /> Create payment</button>
      </div>
      {paymentOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4" onMouseDown={event => { if (event.target === event.currentTarget) { setPaymentOpen(false); setPaymentCreated(null) } }}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{paymentCreated ? 'Demo payment created' : 'Create a payment'}</h3>
                <p className="mt-1 text-xs text-slate-500">{paymentCreated ? 'Your demo payment details are ready.' : 'Enter details to create a sample payment.'}</p>
              </div>
              <button type="button" aria-label="Close payment form" onClick={() => { setPaymentOpen(false); setPaymentCreated(null) }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
            </div>

            {paymentCreated ? (
              <div className="mt-6">
                <div className="rounded-xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto text-emerald-600" size={36} />
                  <p className="mt-3 text-2xl font-bold text-slate-900">${paymentCreated.amount}</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">Demo payment created</p>
                </div>
                <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 text-xs">
                  <p><span className="text-slate-400">Customer:</span> <strong>{paymentCreated.name}</strong></p>
                  <p><span className="text-slate-400">Email:</span> <strong>{paymentCreated.email}</strong></p>
                  <p><span className="text-slate-400">Description:</span> <strong>{paymentCreated.description || 'Not provided'}</strong></p>
                </div>
                <p className="mt-4 text-center text-[11px] text-slate-500">Demo only. No real payment was processed.</p>
                <button type="button" onClick={() => { setPaymentOpen(false); setPaymentCreated(null) }} className="mt-5 w-full rounded-xl bg-[#635BFF] py-3 text-xs font-bold text-white hover:bg-[#5148e5]">Done</button>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="mt-6 space-y-4">
                <label className="block text-xs font-semibold text-slate-600">Customer name
                  <input name="name" required maxLength="80" placeholder="e.g. Olivia Rhye" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#635BFF]" />
                </label>
                <label className="block text-xs font-semibold text-slate-600">Customer email
                  <input name="email" type="email" required maxLength="120" placeholder="customer@example.com" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#635BFF]" />
                </label>
                <label className="block text-xs font-semibold text-slate-600">Amount (USD)
                  <input name="amount" type="number" required min="0.01" max="1000000" step="0.01" placeholder="100.00" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#635BFF]" />
                </label>
                <label className="block text-xs font-semibold text-slate-600">Description (optional)
                  <input name="description" maxLength="160" placeholder="What is this payment for?" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#635BFF]" />
                </label>
                <div className="rounded-lg bg-amber-50 p-3 text-[11px] text-amber-800">This is a demonstration only. No card will be charged and no money will be transferred.</div>
                <button type="submit" className="w-full rounded-xl bg-[#635BFF] py-3 text-xs font-bold text-white hover:bg-[#5148e5]">Create demo payment</button>
              </form>
            )}
          </div>
        </div>
      )}

      <section className="mt-7 grid overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm md:grid-cols-2">
        <div className="flex flex-col justify-center bg-gradient-to-br from-[#211B55] via-[#332C83] to-[#635BFF] p-6 text-white sm:p-8">
          <span className="mb-4 w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-wider text-indigo-100">
            PAYFLOW BUSINESS WORKSPACE
          </span>
          <h2 className="max-w-md text-2xl font-bold leading-tight sm:text-3xl">
            Payments and business insights, all in one place.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-indigo-100/80">
            Explore your payment activity, understand business performance and manage your demo workspace.
          </p>
          <p className="mt-6 text-xs font-medium text-indigo-200">
            Professional finance workspace Â· Demo environment
          </p>
        </div>
        <div className="relative min-h-[220px] overflow-hidden bg-slate-100 sm:min-h-[280px]">
          <img
            src="/images/illustrations/finance-workspace.jpg"
            alt="Professional finance workspace with laptop and business desk"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>
      {activePage !== 'Overview' && <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5"><p className="font-semibold text-slate-800">{activePage} workspace</p><p className="mt-1 text-sm text-slate-500">This section will be implemented in the next feature batches.</p></div>}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(item => <StatCard key={item.label} item={item} />)}</div>
      <div className="mt-6"><RevenueChart /></div>
      <div className="mt-6"><RecentTransactions /></div>
      <p className="mt-5 text-center text-[10px] text-slate-400">PAYFLOW demonstration Â· All figures and transactions are sample data.</p>
    </div>
  )
}
