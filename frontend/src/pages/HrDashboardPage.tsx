import { StatCard } from "../components/ui/StatCard";

const recentCandidates = [
  { name: "Jordan Lee", role: "Senior Product Designer", stage: "Portfolio review" },
  { name: "Maya Patel", role: "Backend Engineer", stage: "Technical interview" },
  { name: "Avery Chen", role: "Data Analyst", stage: "Recruiter screen" },
];

export function HrDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Overview</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">HR dashboard</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">A focused view of hiring activity using placeholder data.</p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Open roles" value="12" detail="Across 5 departments" />
        <StatCard label="Active candidates" value="148" detail="18 added this week" />
        <StatCard label="Interviews today" value="9" detail="Next at 10:30 AM" />
        <StatCard label="Offers pending" value="4" detail="Awaiting approval" />
      </section>
      <section className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800"><div><h2 className="font-semibold">Recent candidates</h2><p className="mt-1 text-sm text-slate-500">Latest movement in the hiring pipeline.</p></div><button className="text-sm font-medium text-slate-700 hover:underline dark:text-slate-300">View pipeline</button></div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {recentCandidates.map((candidate) => <div key={candidate.name} className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="font-medium">{candidate.name}</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{candidate.role}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{candidate.stage}</span></div>)}
        </div>
      </section>
    </div>
  );
}
