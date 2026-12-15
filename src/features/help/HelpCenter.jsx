import { useMemo, useState } from 'react'
import { Search, MessageCircle, BookOpen, CreditCard, ShieldCheck, ChevronDown, Send, LifeBuoy } from 'lucide-react'

const articles = [
  { category: 'Getting started', question: 'Is PAYFLOW connected to a real payment processor?', answer: 'No. This project is a frontend demonstration. It does not process real payments, connect to banks, or move real money.' },
  { category: 'Transactions', question: 'How can I find a transaction?', answer: 'Open Transactions from the sidebar. Use the search field to find a demo transaction by ID, customer, email, or payment method. You can also filter by status.' },
  { category: 'Payouts', question: 'Can I create a payout?', answer: 'Yes, you can create a simulated payout from the Payouts page. The demo balance and payout history update locally in your browser. No bank transfer occurs.' },
  { category: 'Customers', question: 'Can I add or edit customers?', answer: 'Open Customers and use the add or edit actions. Changes are stored in browser local storage for this demo.' },
  { category: 'Products', question: 'Where can I manage products?', answer: 'The Products page lets you search, filter, add, edit, and remove sample catalog items.' },
  { category: 'Security', question: 'Where are my settings stored?', answer: 'Current settings and demo records are stored in your browser local storage. Avoid entering real personal, financial, or account credentials.' },
]

const categories = [
  { title: 'Getting started', icon: BookOpen, count: 1 },
  { title: 'Transactions', icon: CreditCard, count: 1 },
  { title: 'Payouts', icon: CreditCard, count: 1 },
  { title: 'Customers', icon: MessageCircle, count: 1 },
  { title: 'Products', icon: CreditCard, count: 1 },
  { title: 'Security', icon: ShieldCheck, count: 1 },
]


export default function HelpCenter() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(0)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const filtered = useMemo(() => articles.filter(item => `${item.category} ${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase())), [query])

  function submitSupport(event) {
    event.preventDefault()
    if (!message.trim()) return
    const current = JSON.parse(localStorage.getItem('payflow_support_messages') || '[]')
    localStorage.setItem('payflow_support_messages', JSON.stringify([{ message: message.trim(), date: new Date().toISOString() }, ...current]))
    setMessage('')
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7 text-slate-100">
      <div className="rounded-3xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/20 via-slate-900 to-slate-900 px-6 py-10 text-center sm:px-10">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-400/15 text-indigo-300"><LifeBuoy size={24} /></div>
        <p className="text-sm text-indigo-300">PAYFLOW support</p>
        <h1 className="mt-2 text-3xl font-bold">How can we help?</h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400">Search the help articles to learn how this demo workspace works.</p>
        <div className="relative mx-auto mt-6 max-w-xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input value={query} onChange={e => { setQuery(e.target.value); setOpen(0) }} placeholder="Search help articles..." className="w-full rounded-xl border border-slate-700 bg-slate-950/90 py-3.5 pl-11 pr-4 text-sm outline-none focus:border-indigo-400" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {categories.map(category => (
          <div key={category.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <category.icon className="mb-3 text-indigo-400" size={21} />
            <h2 className="text-sm font-semibold">{category.title}</h2>
            <p className="mt-1 text-xs text-slate-500">{category.count} help article{category.count > 1 ? 's' : ''}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <h2 className="mb-4 flex items-center gap-2 font-semibold"><BookOpen size={18} className="text-indigo-400" /> Frequently asked questions</h2>
        <div className="divide-y divide-slate-800">
          {filtered.map((item, index) => (
            <div key={item.question} className="py-4">
              <button onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium hover:text-indigo-300">
                <span>{item.question}</span><ChevronDown size={17} className={`shrink-0 transition-transform ${open === index ? 'rotate-180 text-indigo-400' : 'text-slate-500'}`} />
              </button>
              {open === index && <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">{item.answer}</p>}
              <p className="mt-2 text-xs text-slate-600">{item.category}</p>
            </div>
          ))}
          {filtered.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No matching articles found. Try another search.</p>}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3"><MessageCircle className="text-indigo-400" size={21} /><div><h2 className="font-semibold">Contact demo support</h2><p className="text-xs text-slate-500">Submit a message to save it locally in this demo.</p></div></div>
        <form onSubmit={submitSupport}>
          <textarea value={message} onChange={e => { setMessage(e.target.value); setSubmitted(false) }} rows={4} maxLength={1000} placeholder="Describe what you need help with..." className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm outline-none focus:border-indigo-400" />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600">Do not include passwords or real financial information.</p>
            <button type="submit" disabled={!message.trim()} className="inline-flex items-center gap-2 rounded-xl bg-[#635bff] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5148ed] disabled:cursor-not-allowed disabled:opacity-40"><Send size={15} /> Submit message</button>
          </div>
          {submitted && <p className="mt-3 text-sm text-emerald-400">Your demo support message was saved in this browser.</p>}
        </form>
      </section>
    </div>
  )
}
