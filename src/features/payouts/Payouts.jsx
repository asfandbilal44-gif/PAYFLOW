import { useEffect, useMemo, useState } from 'react'
import { Wallet, Clock3, CheckCircle2, Plus, Search, X, Download } from 'lucide-react'

const seed = [
  { id: 'PO-2048', date: '2026-12-12', amount: 4280, destination: 'Business Checking •••• 4821', status: 'Paid' },
  { id: 'PO-2047', date: '2026-12-09', amount: 2150, destination: 'Business Checking •••• 4821', status: 'Paid' },
  { id: 'PO-2046', date: '2026-12-06', amount: 3600, destination: 'Business Savings •••• 9012', status: 'In transit' },
  { id: 'PO-2045', date: '2026-12-02', amount: 1850, destination: 'Business Checking •••• 4821', status: 'Paid' },
]

const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value)

export default function Payouts() {
  const [payouts, setPayouts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('payflow_payouts')) || seed }
    catch { return seed }
  })
  const [balance, setBalance] = useState(() => Number(localStorage.getItem('payflow_balance')) || 12480.50)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [amount, setAmount] = useState('')
  const [destination, setDestination] = useState('Business Checking •••• 4821')
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('payflow_payouts', JSON.stringify(payouts))
    localStorage.setItem('payflow_balance', String(balance))
  }, [payouts, balance])

  const filtered = useMemo(() => payouts.filter(item => {
    const matchesQuery = `${item.id} ${item.destination}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (filter === 'All' || item.status === filter)
  }), [payouts, query, filter])

  const inTransit = payouts.filter(p => p.status === 'In transit').reduce((sum, p) => sum + p.amount, 0)
  const paid = payouts.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0)

  function createPayout(event) {
    event.preventDefault()
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return setError('Enter a valid amount greater than zero.')
    if (value > balance) return setError('Amount exceeds your available demo balance.')
    const item = {
      id: `PO-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().slice(0, 10),
      amount: value,
      destination,
      status: 'Scheduled',
    }
    setPayouts(current => [item, ...current])
    setBalance(current => Number((current - value).toFixed(2)))
    setAmount('')
    setError('')
    setShowModal(false)
  }

  function exportCsv() {
    const rows = [['Payout ID', 'Date', 'Amount', 'Destination', 'Status'], ...filtered.map(p => [p.id, p.date, p.amount, p.destination, p.status])]
    const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'payflow-payouts.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const statusStyle = {
    Paid: 'bg-emerald-400/10 text-emerald-400',
    'In transit': 'bg-blue-400/10 text-blue-400',
    Scheduled: 'bg-amber-400/10 text-amber-400',
    Failed: 'bg-rose-400/10 text-rose-400',
  }

  return (
    <div className="space-y-7 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Money movement</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Payouts</h1>
          <p className="mt-1 text-sm text-slate-500">Manage and review your demo payouts.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5148ed]">
          <Plus size={17} /> Create payout
        </button>
      </div>

      <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/15 via-slate-900 to-slate-900 p-6">
        <p className="text-sm text-slate-400">Available demo balance</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold tracking-tight">{money(balance)}</h2>
          <span className="rounded-full border border-indigo-300/20 bg-indigo-400/10 px-3 py-1 text-xs text-indigo-200">Demo environment</span>
        </div>
        <p className="mt-3 text-xs text-slate-500">Sample funds only. No real bank transfer or payment is made.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          { label: 'Available balance', value: money(balance), icon: Wallet, color: 'text-indigo-400' },
          { label: 'In transit', value: money(inTransit), icon: Clock3, color: 'text-blue-400' },
          { label: 'Successfully paid', value: money(paid), icon: CheckCircle2, color: 'text-emerald-400' },
        ].map(card => (
          <div key={card.label} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{card.label}</p>
              <card.icon size={19} className={card.color} />
            </div>
            <p className="mt-3 text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 p-5">
          <div>
            <h2 className="font-semibold">Payout history</h2>
            <p className="mt-1 text-xs text-slate-500">{filtered.length} records</p>
          </div>
          <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800">
            <Download size={15} /> Export CSV
          </button>
        </div>
        <div className="flex flex-col gap-3 p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search payout or destination..." className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-400" />
          </div>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm outline-none focus:border-indigo-400">
            {['All', 'Paid', 'In transit', 'Scheduled', 'Failed'].map(status => <option key={status}>{status}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-950/70 text-xs uppercase tracking-wider text-slate-500">
              <tr>{['Payout', 'Date', 'Destination', 'Amount', 'Status'].map(label => <th key={label} className="px-5 py-3 font-medium">{label}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filtered.map(p => (
                <tr key={p.id} className="transition hover:bg-slate-800/30">
                  <td className="px-5 py-4 font-semibold">{p.id}</td>
                  <td className="px-5 py-4 text-slate-400">{p.date}</td>
                  <td className="px-5 py-4 text-slate-300">{p.destination}</td>
                  <td className="px-5 py-4 font-semibold">{money(p.amount)}</td>
                  <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[p.status] || statusStyle.Scheduled}`}>{p.status}</span></td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="5" className="px-5 py-12 text-center text-slate-500">No payouts match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form onSubmit={createPayout} className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div><h2 className="text-lg font-bold">Create a payout</h2><p className="mt-1 text-xs text-slate-400">This only updates the local demo.</p></div>
              <button type="button" onClick={() => { setShowModal(false); setError('') }} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800"><X size={18} /></button>
            </div>
            <label className="mb-2 block text-sm text-slate-300">Amount (USD)</label>
            <input autoFocus type="number" min="0.01" step="0.01" max={balance} value={amount} onChange={e => { setAmount(e.target.value); setError('') }} placeholder="0.00" className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-lg outline-none focus:border-indigo-400" />
            <label className="mb-2 block text-sm text-slate-300">Destination</label>
            <select value={destination} onChange={e => setDestination(e.target.value)} className="mb-4 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none focus:border-indigo-400">
              <option>Business Checking •••• 4821</option>
              <option>Business Savings •••• 9012</option>
            </select>
            {error && <p className="mb-4 text-sm text-rose-400">{error}</p>}
            <p className="mb-5 text-xs text-slate-500">Available demo balance: {money(balance)}</p>
            <button type="submit" className="w-full rounded-xl bg-[#635bff] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#5148ed]">Schedule demo payout</button>
          </form>
        </div>
      )}
    </div>
  )
}
