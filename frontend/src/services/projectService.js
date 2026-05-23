import { apiClient } from './api';

export async function listProjects(token) {
  const { data } = await apiClient.get('/api/projects', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
}

export async function createProject(token, payload) {
  const { data } = await apiClient.post('/api/projects', payload, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return data;
}
