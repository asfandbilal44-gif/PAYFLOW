import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Package, MoreHorizontal, Pencil, Trash2, X, Boxes } from "lucide-react";

const seed = [
  { id: 1, name: "Starter Plan", category: "Subscription", price: 19, stock: 120, status: "Active" },
  { id: 2, name: "Professional Plan", category: "Subscription", price: 49, stock: 85, status: "Active" },
  { id: 3, name: "Enterprise Plan", category: "Subscription", price: 129, stock: 30, status: "Active" },
  { id: 4, name: "Premium Add-on", category: "Digital", price: 29, stock: 0, status: "Draft" },
];

const money = n => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export default function Products() {
  const [products, setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("payflow_products")) || seed; }
    catch { return seed; }
  });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [menu, setMenu] = useState(null);
  const [form, setForm] = useState({ name: "", category: "Subscription", price: "", stock: "", status: "Active" });

  useEffect(() => {
    localStorage.setItem("payflow_products", JSON.stringify(products));
  }, [products]);

  const filtered = useMemo(() => products.filter(p =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()) &&
    (category === "All" || p.category === category)
  ), [products, query, category]);

  const openForm = product => {
    setEditing(product || null);
    setForm(product ? { ...product } : { name: "", category: "Subscription", price: "", stock: "", status: "Active" });
    setMenu(null);
    setShowForm(true);
  };

  const save = e => {
    e.preventDefault();
    const item = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (!item.name.trim() || item.price < 0 || item.stock < 0) return;
    if (editing) setProducts(old => old.map(p => p.id === editing.id ? { ...p, ...item } : p));
    else setProducts(old => [{ ...item, id: Date.now() }, ...old]);
    setShowForm(false);
  };

  const remove = id => {
    if (window.confirm("Delete this demo product?")) setProducts(old => old.filter(p => p.id !== id));
    setMenu(null);
  };

  return (
    <div className="space-y-7 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">Catalog management</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Products</h2>
          <p className="mt-2 text-sm text-slate-500">Manage products, pricing and availability.</p>
        </div>
        <button onClick={() => openForm()} className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700">
          <Plus size={17}/> Add product
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex justify-between text-sm text-slate-500">Total products <Package size={18} className="text-violet-500"/></div><p className="mt-3 text-2xl font-bold">{products.length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex justify-between text-sm text-slate-500">Active products <Boxes size={18} className="text-emerald-500"/></div><p className="mt-3 text-2xl font-bold">{products.filter(p => p.status === "Active").length}</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex justify-between text-sm text-slate-500">Total inventory <Package size={18} className="text-blue-500"/></div><p className="mt-3 text-2xl font-bold">{products.reduce((s,p) => s + Number(p.stock), 0)}</p></div>
      </div>

      <section className="overflow-visible rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
          <div className="relative min-w-52 flex-1 sm:max-w-sm">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"/>
          </div>
          <select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm">
            <option>All</option><option>Subscription</option><option>Digital</option><option>Physical</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-5 py-4">Product</th><th className="px-5 py-4">Category</th><th className="px-5 py-4">Price</th><th className="px-5 py-4">Stock</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => <tr key={p.id} className="transition hover:bg-violet-50/30">
                <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-600"><Package size={19}/></div><span className="font-semibold text-slate-800">{p.name}</span></div></td>
                <td className="px-5 py-4 text-slate-500">{p.category}</td>
                <td className="px-5 py-4 font-semibold text-slate-800">{money(p.price)}</td>
                <td className="px-5 py-4 text-slate-600">{p.stock}</td>
                <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{p.status}</span></td>
                <td className="relative px-5 py-4">
                  <button onClick={() => setMenu(menu === p.id ? null : p.id)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><MoreHorizontal size={19}/></button>
                  {menu === p.id && <div className="absolute right-8 top-12 z-20 w-36 rounded-xl border border-slate-200 bg-white p-1 shadow-xl"><button onClick={() => openForm(p)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left hover:bg-slate-50"><Pencil size={14}/> Edit</button><button onClick={() => remove(p.id)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50"><Trash2 size={14}/> Delete</button></div>}
                </td>
              </tr>)}
              {filtered.length === 0 && <tr><td colSpan="6" className="p-10 text-center text-slate-500">No products found.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">Showing {filtered.length} of {products.length} demo products · Saved in this browser</div>
      </section>

      {showForm && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" onMouseDown={e => { if(e.target === e.currentTarget) setShowForm(false); }}>
        <form onSubmit={save} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-5 flex items-center justify-between"><div><h3 className="text-xl font-bold text-slate-900">{editing ? "Edit product" : "Add product"}</h3><p className="mt-1 text-sm text-slate-500">Enter product information.</p></div><button type="button" onClick={() => setShowForm(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={19}/></button></div>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">Product name<input required value={form.name} onChange={e => setForm({...form,name:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5 outline-none focus:border-violet-400"/></label>
            <label className="block text-sm font-medium text-slate-700">Category<select value={form.category} onChange={e => setForm({...form,category:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5"><option>Subscription</option><option>Digital</option><option>Physical</option></select></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm font-medium text-slate-700">Price ($)<input required type="number" min="0" step="0.01" value={form.price} onChange={e => setForm({...form,price:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5"/></label>
              <label className="block text-sm font-medium text-slate-700">Stock<input required type="number" min="0" step="1" value={form.stock} onChange={e => setForm({...form,stock:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5"/></label>
            </div>
            <label className="block text-sm font-medium text-slate-700">Status<select value={form.status} onChange={e => setForm({...form,status:e.target.value})} className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2.5"><option>Active</option><option>Draft</option></select></label>
          </div>
          <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button><button type="submit" className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">{editing ? "Save changes" : "Add product"}</button></div>
        </form>
      </div>}
    </div>
  );
}
