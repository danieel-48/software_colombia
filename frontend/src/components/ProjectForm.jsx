import { useState } from 'react';

export function ProjectForm({ onSubmit, disabled }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({ name, description: description || null });
    setName('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 grid gap-3 rounded-2xl border border-ink/10 bg-white p-4 shadow-card">
      <h3 className="font-display text-lg text-ink">Crear Proyecto</h3>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        minLength={2}
        placeholder="Nombre del proyecto"
        className="rounded-xl border border-ink/20 px-3 py-2 outline-none focus:border-mint"
      />
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={3}
        placeholder="Descripcion breve"
        className="rounded-xl border border-ink/20 px-3 py-2 outline-none focus:border-mint"
      />
      <button
        type="submit"
        disabled={disabled}
        className="w-fit rounded-xl bg-ink px-4 py-2 font-semibold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:bg-ink/40"
      >
        {disabled ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  );
}
