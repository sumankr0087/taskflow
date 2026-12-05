import { api } from './api';

// All task-related network calls live here. Components never call axios directly.
export const taskService = {
  list: () => api.get('/tasks').then((r) => r.data),
  create: (data) => api.post('/tasks', data).then((r) => r.data),
  update: (id, data) => api.put(`/tasks/${id}`, data).then((r) => r.data),
  updateStatus: (id, status) =>
    api.patch(`/tasks/${id}/status`, { status }).then((r) => r.data),
  remove: (id) => api.delete(`/tasks/${id}`).then((r) => r.data),
};
