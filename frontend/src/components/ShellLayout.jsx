import { Link, useNavigate } from 'react-router-dom';

import { useAuthStore } from '../store/authStore';

export function ShellLayout({ title, subtitle, children }) {
  const navigate = useNavigate();
  const { user, activeWorkspace, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-6 md:px-6 md:py-10">
      <header className="mb-8 rounded-3xl border border-ink/10 bg-white/90 p-5 shadow-card backdrop-blur md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.22em] text-coral">Project SaaS MVP</p>
            <h1 className="font-display text-2xl text-ink md:text-3xl">{title}</h1>
            <p className="mt-1 text-sm text-slate">{subtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {activeWorkspace && (
              <span className="rounded-full bg-mint/20 px-3 py-1 font-semibold text-ink">
                {activeWorkspace.name} · {activeWorkspace.role}
              </span>
            )}
            {user && <span className="rounded-full bg-ink/10 px-3 py-1 text-ink">{user.email}</span>}
            <Link to="/workspaces" className="rounded-full border border-ink/20 px-3 py-1 text-ink hover:bg-ink hover:text-white">
              Workspaces
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-coral/40 px-3 py-1 text-coral hover:bg-coral hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
