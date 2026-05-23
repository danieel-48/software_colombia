import { authApiClient } from './api';

export async function login(email, password) {
  const { data } = await authApiClient.post('/api/auth/login', { email, password });
  return data;
}

export async function issueWorkspaceToken(workspaceId) {
  const { data } = await authApiClient.post('/api/auth/token', { workspace_id: workspaceId });
  return data;
}
