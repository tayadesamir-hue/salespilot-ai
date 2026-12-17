
import {
  Users,
  Target,
  IndianRupee,
  TrendingUp,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Leads",
    value: "0",
    change: "Start adding leads",
    icon: Users,
  },
  {
    title: "Open Opportunities",
    value: "0",
    change: "Track your sales pipeline",
    icon: Target,
  },
  {
    title: "Revenue Pipeline",
    value: "₹0",
    change: "Your potential revenue",
    icon: IndianRupee,
  },
  {
    title: "Conversion Rate",
    value: "0%",
    change: "Track your performance",
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">
              SALESPILOT AI
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Dashboard
            </h1>
            <p className="mt-2 text-slate-500">
              Welcome back! Here's your sales overview.
            </p>
          </div>

          <div className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
            ST
          </div>
        </header>

        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Icon size={21} />
                  </div>
                </div>

                <h2 className="mt-6 text-3xl font-bold text-slate-900">
                  {stat.value}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  {stat.change}
                </p>
              </div>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Sales Pipeline
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your opportunities will appear here.
            </p>
            <div className="mt-8 flex h-32 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
              No opportunities yet
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Activities
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Keep track of your sales activities.
            </p>
            <div className="mt-8 flex h-32 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
              No activities yet
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
