import { useMemo, useState } from "react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";
import { ChartNoAxesCombined, TrendingUp, CreditCard, Users, ArrowUpRight, Download } from "lucide-react";

const monthly = [
  { month: "Jan", revenue: 12400, payments: 820 },
  { month: "Feb", revenue: 15800, payments: 940 },
  { month: "Mar", revenue: 14200, payments: 890 },
  { month: "Apr", revenue: 19600, payments: 1120 },
  { month: "May", revenue: 17400, payments: 1050 },
  { month: "Jun", revenue: 22800, payments: 1380 },
  { month: "Jul", revenue: 21400, payments: 1290 },
  { month: "Aug", revenue: 26500, payments: 1540 },
  { month: "Sep", revenue: 24100, payments: 1460 },
  { month: "Oct", revenue: 29800, payments: 1710 },
  { month: "Nov", revenue: 27600, payments: 1630 },
  { month: "Dec", revenue: 34200, payments: 1920 },
];

const methods = [
  { name: "Card", value: 62, color: "#635BFF" },
  { name: "Bank transfer", value: 24, color: "#14B8A6" },
  { name: "Wallet", value: 14, color: "#F59E0B" },
];

const money = n => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xl"><p className="text-xs text-slate-500">{label}</p><p className="mt-1 font-bold text-violet-600">{money(payload[0].value)}</p></div>;
}

export default function Analytics() {
  const [range, setRange] = useState("12 months");
  const chartData = useMemo(() => {
    if (range === "6 months") return monthly.slice(-6);
    if (range === "3 months") return monthly.slice(-3);
    return monthly;
  }, [range]);

  const totalRevenue = chartData.reduce((sum, item) => sum + item.revenue, 0);
  const totalPayments = chartData.reduce((sum, item) => sum + item.payments, 0);

  const exportReport = () => {
    const rows = [["Month", "Revenue USD", "Payments"], ...chartData.map(d => [d.month, d.revenue, d.payments])];
    const csv = rows.map(row => row.join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "payflow-analytics-demo.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7 p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-violet-600">Business intelligence</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Analytics</h2>
          <p className="mt-2 text-sm text-slate-500">Understand your business performance and payment trends.</p>
        </div>
        <button onClick={exportReport} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-violet-300 hover:text-violet-600"><Download size={16}/> Export report</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total revenue", money(totalRevenue), "+18.2%", TrendingUp],
          ["Successful payments", totalPayments.toLocaleString(), "+12.5%", CreditCard],
          ["Average payment", money(totalRevenue / Math.max(totalPayments, 1)), "+4.3%", ChartNoAxesCombined],
          ["Growth trend", "+18.2%", "vs previous period", Users],
        ].map(([label,value,trend,Icon]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-50 text-violet-600"><Icon size={18}/></span></div>
            <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
            <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600"><ArrowUpRight size={14}/>{trend}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div><h3 className="text-lg font-bold text-slate-900">Revenue overview</h3><p className="mt-1 text-xs text-slate-500">Monthly revenue performance · Demo data</p></div>
          <select value={range} onChange={e => setRange(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400"><option>12 months</option><option>6 months</option><option>3 months</option></select>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
              <defs><linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#635BFF" stopOpacity={0.25}/><stop offset="95%" stopColor="#635BFF" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF0F5"/>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 12 }}/>
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }} tickFormatter={v => `$${v/1000}k`} width={45}/>
              <Tooltip content={<CustomTooltip/>}/>
              <Area type="monotone" dataKey="revenue" stroke="#635BFF" strokeWidth={3} fill="url(#revenueGradient)" activeDot={{ r: 6, strokeWidth: 0 }}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-bold text-slate-900">Payment volume</h3>
          <p className="mt-1 text-xs text-slate-500">Successful demo payments by month</p>
          <div className="mt-5 h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEF0F5"/>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }}/>
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94A3B8", fontSize: 11 }}/>
                <Tooltip/>
                <Bar dataKey="payments" fill="#14B8A6" radius={[6,6,0,0]} maxBarSize={32}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-lg font-bold text-slate-900">Payment methods</h3>
          <p className="mt-1 text-xs text-slate-500">Demo distribution by payment type</p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="h-[230px] w-full sm:w-1/2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart><Pie data={methods} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={4}>{methods.map(m => <Cell key={m.name} fill={m.color}/>)}</Pie><Tooltip formatter={v => `${v}%`}/></PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full space-y-4 sm:w-1/2">
              {methods.map(m => <div key={m.name} className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ backgroundColor: m.color }}/><span className="text-sm text-slate-600">{m.name}</span></div><span className="text-sm font-bold text-slate-900">{m.value}%</span></div>)}
            </div>
          </div>
        </section>
      </div>
      <p className="text-center text-xs text-slate-400">PAYFLOW analytics preview · All figures shown are sample demonstration data.</p>
    </div>
  );
}
