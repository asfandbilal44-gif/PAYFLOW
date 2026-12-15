import { useMemo, useState } from 'react'
import { Search, Download, Eye, X, CreditCard, CheckCircle2, Clock3, XCircle } from 'lucide-react'

const initialTransactions = [
  { id: 'TXN-82941', name: 'Olivia Rhye', email: 'olivia@example.com', amount: 1240, date: '2026-12-14', method: 'Visa ···· 4242', status: 'Succeeded' },
  { id: 'TXN-82940', name: 'Phoenix Baker', email: 'phoenix@example.com', amount: 850, date: '2026-12-14', method: 'Mastercard ···· 8210', status: 'Succeeded' },
  { id: 'TXN-82939', name: 'Lana Steiner', email: 'lana@example.com', amount: 2400, date: '2026-12-14', method: 'Visa ···· 1092', status: 'Pending' },
  { id: 'TXN-82938', name: 'Demi Wilkinson', email: 'demi@example.com', amount: 320, date: '2026-12-13', method: 'Visa ···· 5531', status: 'Succeeded' },
  { id: 'TXN-82937', name: 'Candice Wu', email: 'candice@example.com', amount: 670, date: '2026-12-13', method: 'Mastercard ···· 9021', status: 'Failed' },
  { id: 'TXN-82936', name: 'Natali Craig', email: 'natali@example.com', amount: 1780, date: '2026-12-12', method: 'Visa ···· 7821', status: 'Succeeded' },
  { id: 'TXN-82935', name: 'Drew Cano', email: 'drew@example.com', amount: 540, date: '2026-12-12', method: 'Mastercard ···· 3301', status: 'Pending' },
  { id: 'TXN-82934', name: 'Andi Lane', email: 'andi@example.com', amount: 920, date: '2026-12-11', method: 'Visa ···· 1984', status: 'Succeeded' },
]

function Status({ value }) {
  const config = {
    Succeeded: [CheckCircle2, 'bg-emerald-50 text-emerald-700'],
    Pending: [Clock3, 'bg-amber-50 text-amber-700'],
    Failed: [XCircle, 'bg-rose-50 text-rose-700'],
  }
  const [Icon, style] = config[value]
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${style}`}><Icon size={12} />{value}</span>
}

export default function Transactions() {
  const [items] = useState(initialTransactions)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('newest')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const result = items.filter(t => {
      const matchesQuery = `${t.id} ${t.name} ${t.email} ${t.method}`.toLowerCase().includes(query.toLowerCase())
      return matchesQuery && (filter === 'All' || t.status === filter)
    })
    return result.sort((a, b) => sort === 'highest' ? b.amount - a.amount : sort === 'lowest' ? a.amount - b.amount : b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  }, [items, query, filter, sort])

  const exportCSV = () => {
    const rows = [['ID', 'Customer', 'Email', 'Amount USD', 'Date', 'Payment method', 'Status'], ...filtered.map(t => [t.id, t.name, t.email, t.amount, t.date, t.method, t.status])]
    const csv = rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\r\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'payflow-demo-transactions.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-[1440px] p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="text-2xl font-bold tracking-tight text-slate-900">Transactions</h2><p className="mt-1 text-sm text-slate-500">Manage and review your payment activity.</p></div>
        <button onClick={exportCSV} className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-4 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-100 hover:bg-[#5148e5]"><Download size={15} /> Export CSV</button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          ['Total volume', '$8,720.00', 'bg-indigo-50 text-indigo-600'],
          ['Successful', '5 payments', 'bg-emerald-50 text-emerald-600'],
          ['Needs attention', '3 payments', 'bg-amber-50 text-amber-600'],
        ].map(([label, value, color]) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-xs font-medium text-slate-400">{label}</p><p className="mt-2 text-xl font-bold text-slate-900">{value}</p><span className={`mt-3 inline-block rounded-lg px-2 py-1 text-[10px] font-semibold ${color}`}>Demo data</span></div>)}
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div><h3 className="text-sm font-bold text-slate-900">All transactions</h3><p className="mt-1 text-xs text-slate-400">{filtered.length} results found</p></div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:w-64"><Search size={15} className="text-slate-400" /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search transactions..." className="w-full text-xs outline-none" /></label>
            <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none"><option>All</option><option>Succeeded</option><option>Pending</option><option>Failed</option></select>
            <select value={sort} onChange={e => setSort(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs outline-none"><option value="newest">Newest first</option><option value="highest">Highest amount</option><option value="lowest">Lowest amount</option></select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50/80 text-[10px] font-semibold uppercase tracking-wider text-slate-400"><tr><th className="px-6 py-4">Transaction ID</th><th className="px-4 py-4">Customer</th><th className="px-4 py-4">Date</th><th className="px-4 py-4">Payment method</th><th className="px-4 py-4">Status</th><th className="px-4 py-4 text-right">Amount</th><th className="px-6 py-4 text-right">Details</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(t => <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="px-6 py-4 text-xs font-semibold text-[#635BFF]">{t.id}</td>
                <td className="px-4 py-4"><p className="text-xs font-semibold text-slate-800">{t.name}</p><p className="mt-1 text-[10px] text-slate-400">{t.email}</p></td>
                <td className="px-4 py-4 text-xs text-slate-500">{t.date}</td>
                <td className="px-4 py-4 text-xs text-slate-500">{t.method}</td>
                <td className="px-4 py-4"><Status value={t.status} /></td>
                <td className="px-4 py-4 text-right text-xs font-bold text-slate-800">${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td className="px-6 py-4 text-right"><button onClick={() => setSelected(t)} aria-label={`View ${t.id}`} className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-[#635BFF]"><Eye size={16} /></button></td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan="7" className="p-10 text-center text-xs text-slate-400">No matching transactions found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <p className="mt-5 text-center text-[10px] text-slate-400">Demonstration records only. No real payment processing is connected.</p>

      {selected && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null) }}>
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between"><h3 className="text-lg font-bold text-slate-900">Transaction details</h3><button onClick={() => setSelected(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button></div>
          <div className="my-6 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-[#635BFF]"><CreditCard size={23} /></div><p className="mt-4 text-3xl font-bold text-slate-900">${selected.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p><div className="mt-3"><Status value={selected.status} /></div></div>
          <div className="space-y-4 rounded-xl bg-slate-50 p-4 text-xs">
            <div className="flex justify-between gap-3"><span className="text-slate-400">Transaction ID</span><strong className="text-slate-700">{selected.id}</strong></div>
            <div className="flex justify-between gap-3"><span className="text-slate-400">Customer</span><strong className="text-slate-700">{selected.name}</strong></div>
            <div className="flex justify-between gap-3"><span className="text-slate-400">Email</span><strong className="text-slate-700">{selected.email}</strong></div>
            <div className="flex justify-between gap-3"><span className="text-slate-400">Payment method</span><strong className="text-slate-700">{selected.method}</strong></div>
            <div className="flex justify-between gap-3"><span className="text-slate-400">Date</span><strong className="text-slate-700">{selected.date}</strong></div>
          </div>
          <button onClick={() => setSelected(null)} className="mt-5 w-full rounded-xl bg-[#635BFF] py-3 text-xs font-bold text-white hover:bg-[#5148e5]">Close details</button>
        </div>
      </div>}
    </div>
  )
}
