import { NavLink } from "react-router-dom";

import type { NavigationItem } from "../../types/navigation";

const navigation: NavigationItem[] = [
  { label: "HR dashboard", to: "/hr-dashboard", icon: "▦" },
  { label: "Candidate dashboard", to: "/candidate-dashboard", icon: "◌" },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white p-5 transition-transform dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2">
          <NavLink to="/hr-dashboard" className="flex items-center gap-3 font-semibold tracking-tight text-slate-950 dark:text-white" onClick={onClose}>
            <span className="grid size-9 place-items-center rounded-lg bg-slate-900 text-sm text-white dark:bg-slate-100 dark:text-slate-950">TF</span>
            TalentFlow AI
          </NavLink>
          <button className="rounded-md p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 lg:hidden" onClick={onClose}>×</button>
        </div>

        <nav className="mt-10 space-y-1" aria-label="Primary navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"}`}
            >
              <span className="text-base" aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="font-medium text-slate-900 dark:text-white">TalentFlow workspace</p>
          <p className="mt-1 text-slate-500 dark:text-slate-400">Recruiting, made clear.</p>
        </div>
      </aside>
    </>
  );
}
