import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ShellLayout } from '../components/ShellLayout';
import { issueWorkspaceToken } from '../services/authService';
import { useAuthStore } from '../store/authStore';

export function WorkspaceSelectorPage() {
  const navigate = useNavigate();
  const { user, workspaces, setWorkspaceContext } = useAuthStore();

  const [loadingWorkspaceId, setLoadingWorkspaceId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const handleSelectWorkspace = async (workspace) => {
    setLoadingWorkspaceId(workspace.id);
    setError('');

    try {
      const tokenResponse = await issueWorkspaceToken(workspace.id);
      setWorkspaceContext({
        workspace,
        accessToken: tokenResponse.access_token
      });
      navigate('/projects');
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'No se pudo crear el contexto del workspace.');
    } finally {
      setLoadingWorkspaceId(null);
    }
  };

  return (
    <ShellLayout title="Selecciona un Workspace" subtitle="El rol cambia segun el workspace activo.">
      <div className="grid gap-4 md:grid-cols-2">
        {workspaces.map((workspace, index) => (
          <button
            type="button"
            key={workspace.id}
            onClick={() => handleSelectWorkspace(workspace)}
            disabled={loadingWorkspaceId === workspace.id}
            className="animate-riseIn rounded-2xl border border-ink/10 bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-mint disabled:cursor-not-allowed"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <p className="font-display text-xl text-ink">{workspace.name}</p>
            <p className="mt-2 inline-block rounded-full bg-ink/10 px-3 py-1 text-xs font-semibold text-ink">
              Rol: {workspace.role}
            </p>
            <p className="mt-4 text-sm text-slate">Entrar con permisos contextuales de este espacio.</p>
            <p className="mt-4 text-sm font-semibold text-coral">
              {loadingWorkspaceId === workspace.id ? 'Configurando contexto...' : 'Entrar'}
            </p>
          </button>
        ))}
      </div>
      {error && <p className="mt-4 rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{error}</p>}
    </ShellLayout>
  );
}
