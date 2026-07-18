import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-5 text-center dark:bg-slate-950"><div><p className="text-sm font-semibold text-slate-500">404</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1><p className="mt-3 text-slate-500 dark:text-slate-400">The page you requested is not part of this workspace.</p><Link className="mt-7 inline-flex rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white dark:bg-slate-100 dark:text-slate-950" to="/hr-dashboard">Return to dashboard</Link></div></div>
  );
}
