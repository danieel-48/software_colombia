import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { login } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export function LoginPage() {
  const navigate = useNavigate();
  const { setLoginData } = useAuthStore();

  const [form, setForm] = useState({ email: 'admin@test.com', password: 'admin123' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = await login(form.email, form.password);
      setLoginData(data);
      navigate('/workspaces');
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'No se pudo iniciar sesion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-5xl items-center px-4 py-8 md:px-6">
      <div className="grid w-full gap-6 md:grid-cols-2">
        <section className="animate-riseIn rounded-3xl bg-ink p-6 text-sand shadow-card md:p-8">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-mint">Prueba Desarrollador FullStack</p>
          <h1 className="mt-4 font-display text-3xl md:text-4xl">MVP Project SaaS</h1>
          <p className="mt-4 text-sm text-sand/85">
            Manejo de accesos a los workspaces por roles.
          </p>
          <div className="mt-6 rounded-2xl border border-sand/20 bg-white/10 p-4 text-sm">
            <p className="font-semibold">Credenciales seed</p>
            <p>Email: admin@test.com</p>
            <p>Password: admin123</p>
          </div>
        </section>

        <section className="animate-riseIn rounded-3xl border border-ink/10 bg-white/90 p-6 shadow-card backdrop-blur md:p-8">
          <h2 className="font-display text-2xl text-ink">Iniciar sesion</h2>
          <p className="mt-1 text-sm text-slate">Accede para elegir un workspace y trabajar en sus proyectos.</p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <label className="grid gap-1 text-sm">
              Email
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                required
                className="rounded-xl border border-ink/20 px-3 py-2 outline-none focus:border-mint"
              />
            </label>
            <label className="grid gap-1 text-sm">
              Password
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                required
                className="rounded-xl border border-ink/20 px-3 py-2 outline-none focus:border-mint"
              />
            </label>
            {error && <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-ink px-4 py-2 font-semibold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:bg-ink/40"
            >
              {loading ? 'Validando...' : 'Entrar'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
