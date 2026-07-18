type NavbarProps = {
  isDark: boolean;
  onMenuClick: () => void;
  onThemeToggle: () => void;
};

export function Navbar({ isDark, onMenuClick, onThemeToggle }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 md:px-8">
      <button className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900 lg:hidden" aria-label="Open navigation" onClick={onMenuClick}>☰</button>
      <div className="hidden text-sm text-slate-500 dark:text-slate-400 lg:block">Enterprise recruitment workspace</div>
      <div className="ml-auto flex items-center gap-3">
        <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900" onClick={onThemeToggle}>
          {isDark ? "Light mode" : "Dark mode"}
        </button>
        <div className="grid size-9 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">HR</div>
      </div>
    </header>
  );
}
