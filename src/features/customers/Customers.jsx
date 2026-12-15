import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Users, Mail, MoreHorizontal, Pencil, Trash2, X } from "lucide-react";

const seed = [
  { id: 1, name: "Olivia Rhye", email: "olivia@example.com", company: "Layers", spent: 12450, status: "Active" },
  { id: 2, name: "Phoenix Baker", email: "phoenix@example.com", company: "Catalog", spent: 8920, status: "Active" },
  { id: 3, name: "Lana Steiner", email: "lana@example.com", company: "Circooles", spent: 6340, status: "Inactive" },
  { id: 4, name: "Demi Wilkinson", email: "demi@example.com", company: "Command+R", spent: 5200, status: "Active" },
  { id: 5, name: "Candice Wu", email: "candice@example.com", company: "Sisyphus", spent: 3150, status: "Active" },
];
const money = n => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function Customers() {
  const [customers, setCustomers] = useState(() => {
    try { return JSON.parse(localStorage.getItem("payflow_customers")) || seed; }
    catch { return seed; }
  });
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [menu, setMenu] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", status: "Active" });

  useEffect(() => {
    localStorage.setItem("payflow_customers", JSON.stringify(customers));
  }, [customers]);

  const filtered = useMemo(() => customers.filter(c => {
    const match = `${c.name} ${c.email} ${c.company}`.toLowerCase().includes(query.toLowerCase());
    return match && (filter === "All" || c.status === filter);
  }), [customers, query, filter]);

  const openForm = customer => {
    setEditing(customer || null);
    setForm(customer ? { name: customer.name, email: customer.email, company: customer.company || "", status: customer.status } : { name: "", email: "", company: "", status: "Active" });
    setMenu(null);
    setShowForm(true);
  };

  const saveCustomer = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (editing) {
      setCustomers(old => old.map(c => c.id === editing.id ? { ...c, ...form } : c));
    } else {
      setCustomers(old => [{ ...form, id: Date.now(), spent: 0 }, ...old]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const removeCustomer = id => {
    if (window.confirm("Delete this demo customer?")) setCustomers(old => old.filter(c => c.id !== id));
    setMenu(null);
  };

  return (
    <div className="space-y-7 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><p className="text-sm font-medium text-violet-600">Relationship management</p><h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Customers</h2><p className="mt-2 text-sm text-slate-500">Manage your customer relationships in one place.</p></div>
        <button onClick={() => openForm()} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700"><Plus size={17}/> Add customer</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[["Total customers", customers.length, Users], ["Active customers", customers.filter(c => c.status === "Active").length, Users], ["Lifetime value", money(customers.reduce((s,c) => s+c.spent,0)), Mail]].map(([label,value,Icon]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between text-sm text-slate-500">{label}<Icon size={18} className="text-violet-500"/></div><p className="mt-3 text-2xl font-bold text-slate-900">{value}</p></div>
        ))}
      </div>

      <section className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div className="relative min-w-52 flex-1 sm:max-w-sm"><Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search customers..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"/></div>
          <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none"><option>All</option><option>Active</option><option>Inactive</option></select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Company</th><th className="px-5 py-4">Lifetime spend</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Action</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(c => <tr key={c.id} className="transition hover:bg-violet-50/30">
                <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-full bg-violet-100 font-bold text-violet-700">{c.name.split(" ").map(n=>n[0]).join("").slice(0,2)}</div><div><p className="font-semibold text-slate-800">{c.name}</p><p className="text-xs text-slate-500">{c.email}</p></div></div></td>
                <td className="px-5 py-4 text-slate-600">{c.company || "—"}</td><td className="px-5 py-4 font-semibold text-slate-800">{money(c.spent)}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{c.status}</span></td>
                <td className="relative px-5 py-4"><button onClick={() => setMenu(menu === c.id ? null : c.id)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><MoreHorizontal size={19}/></button>
                  {menu === c.id && <div className="absolute right-8 top-12 z-20 w-36 rounded-xl border border-slate-200 bg-white p-1 shadow-xl"><button onClick={() => openForm(c)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-slate-50"><Pencil size={14}/> Edit</button><button onClick={() => removeCustomer(c.id)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50"><Trash2 size={14}/> Delete</button></div>}
                </td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan="5" className="p-10 text-center text-slate-500">No customers found.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">Showing {filtered.length} of {customers.length} demo customers · Saved in this browser</div>
      </section>

      {showForm && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={e => { if(e.target === e.currentTarget) setShowForm(false); }}>
        <form onSubmit={saveCustomer} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between"><div><h3 className="text-xl font-bold text-slate-900">{editing ? "Edit customer" : "Add customer"}</h3><p className="mt-1 text-sm text-slate-500">Enter customer details below.</p></div><button type="button" onClick={() => setShowForm(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19}/></button></div>
          <div className="space-y-4">
            {[["name","Full name","text"],["email","Email address","email"],["company","Company","text"]].map(([key,label,type]) => <label key={key} className="block text-sm font-medium text-slate-700">{label}<input required={key !== "company"} type={type} value={form[key]} onChange={e => setForm({...form,[key]:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"/></label>)}
            <label className="block text-sm font-medium text-slate-700">Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5"><option>Active</option><option>Inactive</option></select></label>
          </div>
          <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button><button type="submit" className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700">{editing ? "Save changes" : "Add customer"}</button></div>
        </form>
      </div>}
    </div>
  );
}
