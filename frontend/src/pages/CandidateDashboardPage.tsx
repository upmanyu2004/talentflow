import { StatCard } from "../components/ui/StatCard";

const applications = [
  { company: "Northstar", role: "Product Designer", status: "Interview scheduled" },
  { company: "Atlas Labs", role: "Design Systems Lead", status: "Under review" },
  { company: "LedgerWorks", role: "Senior UX Designer", status: "Application sent" },
];

export function CandidateDashboardPage() {
  return (
    <div className="space-y-8">
      <div><p className="text-sm font-medium text-slate-500 dark:text-slate-400">My career</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Candidate dashboard</h1><p className="mt-2 text-slate-500 dark:text-slate-400">Track your applications and next steps in one place.</p></div>
      <section className="grid gap-4 sm:grid-cols-3"><StatCard label="Applications" value="8" detail="3 active this week" /><StatCard label="Interviews" value="2" detail="One upcoming" /><StatCard label="Profile match" value="86%" detail="Strong overall profile" /></section>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950"><h2 className="font-semibold">Applications</h2><div className="mt-5 space-y-3">{applications.map((application) => <article key={application.company} className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center dark:border-slate-800"><div><p className="font-medium">{application.role}</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{application.company}</p></div><span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">{application.status}</span></article>)}</div></section>
    </div>
  );
}
