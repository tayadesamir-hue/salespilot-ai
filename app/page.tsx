
"use client";

import {
  LayoutDashboard,
  Users,
  Building2,
  Target,
  CalendarCheck,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  TrendingUp,
  DollarSign,
  UserPlus,
  Clock,
  Menu,
} from "lucide-react";

const stats = [
  { label: "Total Leads", value: "1,284", change: "+12.8%", icon: Users },
  { label: "Open Opportunities", value: "48", change: "+8.2%", icon: Target },
  { label: "Revenue Pipeline", value: "₹42.8L", change: "+18.4%", icon: DollarSign },
  { label: "Conversion Rate", value: "24.6%", change: "+4.3%", icon: TrendingUp },
];

const leads = [
  { name: "Aarav Sharma", company: "TechNova Solutions", status: "Qualified", value: "₹2,40,000" },
  { name: "Priya Mehta", company: "BrightPath Ltd.", status: "New", value: "₹1,80,000" },
  { name: "Rahul Verma", company: "CloudSync India", status: "Contacted", value: "₹3,20,000" },
  { name: "Sneha Patil", company: "DigitalEdge", status: "Qualified", value: "₹4,10,000" },
];

const activities = [
  { title: "Follow-up call with Aarav Sharma", time: "Today, 10:30 AM" },
  { title: "Proposal sent to BrightPath Ltd.", time: "Today, 12:15 PM" },
  { title: "Meeting with CloudSync India", time: "Tomorrow, 11:00 AM" },
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "Leads", icon: Users },
  { label: "Contacts", icon: UserPlus },
  { label: "Accounts", icon: Building2 },
  { label: "Opportunities", icon: Target },
  { label: "Activities", icon: CalendarCheck },
  { label: "Reports", icon: BarChart3 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-800 md:flex">
      <aside className="hidden w-64 shrink-0 flex-col bg-[#101d35] p-5 text-white md:flex">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 font-bold">S</div>
          <div>
            <h1 className="text-xl font-bold">SalesPilot</h1>
            <p className="text-xs text-slate-400">AI-powered CRM</p>
          </div>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Workspace</p>
        <nav className="space-y-2">
          {navigation.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                item.active ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-700"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto">
          <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-slate-700">
            <Settings size={18} /> Settings
          </a>
          <div className="mt-5 rounded-xl bg-slate-800 p-3">
            <p className="text-sm font-semibold">SalesPilot AI</p>
            <p className="mt-1 text-xs text-slate-400">Your intelligent sales workspace</p>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="rounded-lg border bg-white p-2 md:hidden" aria-label="Menu">
              <Menu size={20} />
            </button>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
              <p className="mt-1 text-sm text-slate-500">Welcome back! Here's your sales overview.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg border bg-white px-3 py-2 sm:flex">
              <Search size={17} className="text-slate-400" />
              <input className="w-36 text-sm outline-none" placeholder="Search..." />
            </div>
            <button className="relative rounded-lg border bg-white p-2.5" aria-label="Notifications">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">ST</div>
          </div>
        </header>

        <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <stat.icon size={19} />
                </div>
              </div>
              <h3 className="mt-4 text-2xl font-bold">{stat.value}</h3>
              <p className="mt-2 text-xs font-semibold text-emerald-600">{stat.change} <span className="font-normal text-slate-400">vs last month</span></p>
            </div>
          ))}
        </section>

        <section className="mb-7 grid gap-5 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Sales Performance</h3>
                <p className="mt-1 text-sm text-slate-500">Monthly revenue overview</p>
              </div>
              <span className="rounded-lg border px-3 py-2 text-xs text-slate-600">Last 6 months</span>
            </div>
            <div className="flex h-52 items-end justify-around gap-3 border-b border-slate-100 px-2">
              {[42, 65, 52, 78, 60, 92].map((height, i) => (
                <div key={i} className="flex h-full flex-1 flex-col justify-end">
                  <div className="w-full rounded-t-md bg-blue-500 transition hover:bg-blue-700" style={{ height: `${height}%` }} />
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-around text-xs text-slate-400">
              {["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => <span key={month}>{month}</span>)}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold">AI Sales Assistant</h3>
            <p className="mt-1 text-sm text-slate-500">Your intelligent sales companion</p>
            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">Sales Insight</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                You have 12 qualified leads that need follow-up. Prioritizing them could help improve your conversion rate.
              </p>
            </div>
            <button className="mt-5 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700">
              Explore AI Insights
            </button>
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold">Recent Leads</h3>
                <p className="mt-1 text-sm text-slate-500">Your latest sales prospects</p>
              </div>
              <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white">
                <Plus size={16} /> Add Lead
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b text-xs uppercase text-slate-400">
                  <tr><th className="pb-3">Name</th><th className="pb-3">Company</th><th className="pb-3">Status</th><th className="pb-3">Value</th></tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.name} className="border-b last:border-0">
                      <td className="py-4 font-semibold">{lead.name}</td>
                      <td className="py-4 text-slate-500">{lead.company}</td>
                      <td className="py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          lead.status === "Qualified" ? "bg-emerald-50 text-emerald-700" :
                          lead.status === "New" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"
                        }`}>{lead.status}</span>
                      </td>
                      <td className="py-4 font-medium">{lead.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm">
            <h3 className="font-bold">Upcoming Activities</h3>
            <p className="mt-1 text-sm text-slate-500">Stay on top of your schedule</p>
            <div className="mt-5 space-y-5">
              {activities.map((activity) => (
                <div key={activity.title} className="flex gap-3">
                  <div className="mt-1 rounded-lg bg-blue-50 p-2 text-blue-600"><Clock size={17} /></div>
                  <div>
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
