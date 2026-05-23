import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  workspaces: [],
  activeWorkspace: null,
  accessToken: null,

  setLoginData: (payload) =>
    set({
      user: payload.user,
      workspaces: payload.workspaces,
      activeWorkspace: null,
      accessToken: null
    }),

  setWorkspaceContext: ({ workspace, accessToken }) =>
    set({
      activeWorkspace: workspace,
      accessToken
    }),

  logout: () =>
    set({
      user: null,
      workspaces: [],
      activeWorkspace: null,
      accessToken: null
    })
}));
