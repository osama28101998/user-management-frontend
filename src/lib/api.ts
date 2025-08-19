import { Permission, Role, User } from '@/types';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = (data: { email: string; password: string }) =>
  api.post('/auth/login', data);

export const register = (data: { username: string; email: string; password: string }) =>
  api.post('/auth/register', data);

export const getUsers = () => api.get('/users');
export const createUser = (data: User) => api.post('/users', data);
export const getUserById = (id: string) => api.get(`/users/${id}`);
export const updateUser = (id: string, data: User) => api.put(`/users/${id}`, data);
export const deleteUser = (id: string) => api.delete(`/users/${id}`);
export const assignRoleToUser = (data: { userId: string; roleId: string }) =>
  api.post('/users/assign-role', data);
export const assignPermissionToUser = (data: { userId: string; permissionId: string }) =>
  api.post('/users/assign-permission', data);

export const getRoles = () => api.get('/roles');
export const createRole = (data: Role) => api.post('/roles', data);
export const getRoleById = (id: string) => api.get(`/roles/${id}`);
export const updateRole = (id: string, data: Role) => api.put(`/roles/${id}`, data);
export const deleteRole = (id: string) => api.delete(`/roles/${id}`);
export const assignPermissionToRole = (data: { roleId: string; permissionId: string }) =>
  api.post('/roles/assign-permission', data);

export const getPermissions = () => api.get('/permissions');
export const createPermission = (data: Permission) => api.post('/permissions', data);
export const getPermissionById = (id: string) => api.get(`/permissions/${id}`);
export const updatePermission = (id: string, data: Permission) => api.put(`/permissions/${id}`, data);
export const deletePermission = (id: string) => api.delete(`/permissions/${id}`);