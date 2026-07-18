import { Link } from "react-router-dom";

export function SignupPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-5 dark:bg-slate-950">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-semibold text-slate-500">TalentFlow AI</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Create your workspace</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">A placeholder sign-up experience for the frontend shell.</p>
        <form className="mt-8 space-y-4" onSubmit={(event) => event.preventDefault()}>
          <label className="block text-sm font-medium">Full name<input className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 outline-none ring-slate-400 focus:ring-2 dark:border-slate-700" placeholder="Alex Morgan" /></label>
          <label className="block text-sm font-medium">Work email<input className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2.5 outline-none ring-slate-400 focus:ring-2 dark:border-slate-700" placeholder="alex@company.com" type="email" /></label>
          <button className="w-full rounded-lg bg-slate-900 py-2.5 font-medium text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white" type="submit">Create account</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link className="font-medium text-slate-900 underline dark:text-white" to="/login">Sign in</Link></p>
      </section>
    </div>
  );
}
