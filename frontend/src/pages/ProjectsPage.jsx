import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ProjectForm } from '../components/ProjectForm';
import { ShellLayout } from '../components/ShellLayout';
import { createProject, listProjects } from '../services/projectService';
import { useAuthStore } from '../store/authStore';
import { Roles } from '../types/auth';

export function ProjectsPage() {
  const navigate = useNavigate();
  const { user, activeWorkspace, accessToken } = useAuthStore();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  const canCreate = activeWorkspace && [Roles.ADMIN, Roles.EDITOR].includes(activeWorkspace.role);

  useEffect(() => {
    if (!user || !activeWorkspace || !accessToken) {
      navigate('/login');
    }
  }, [user, activeWorkspace, accessToken, navigate]);

  if (!user || !activeWorkspace || !accessToken) {
    return null;
  }

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await listProjects(accessToken);
        setProjects(data);
      } catch (requestError) {
        setError(requestError.response?.data?.detail || 'No se pudieron cargar los proyectos.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [activeWorkspace, accessToken]);

  const handleCreateProject = async (payload) => {
    setCreating(true);
    setError('');
    try {
      const project = await createProject(accessToken, payload);
      setProjects((previous) => [project, ...previous]);
    } catch (requestError) {
      setError(requestError.response?.data?.detail || 'No se pudo crear el proyecto.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <ShellLayout
      title="Dashboard de Proyectos"
      subtitle="Listado contextual por workspace activo y permisos por rol."
    >
      {canCreate ? (
        <ProjectForm onSubmit={handleCreateProject} disabled={creating} />
      ) : (
        <div className="mb-6 rounded-2xl border border-ink/10 bg-white p-4 text-sm text-slate shadow-card">
          Tu rol actual es <strong>{activeWorkspace?.role}</strong>. Puedes visualizar proyectos, pero no crearlos.
        </div>
      )}

      {error && <p className="mb-4 rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">{error}</p>}

      {loading ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-5 text-slate shadow-card">Cargando proyectos...</div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-ink/10 bg-white p-5 text-slate shadow-card">
          No hay proyectos en este workspace.
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="animate-riseIn rounded-2xl border border-ink/10 bg-white p-5 shadow-card"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <h3 className="font-display text-xl text-ink">{project.name}</h3>
              <p className="mt-2 text-sm text-slate">{project.description || 'Sin descripcion'}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-slate/80">
                Creado: {new Date(project.created_at).toLocaleString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </ShellLayout>
  );
}
