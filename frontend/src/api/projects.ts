import { authHeaders, handleResponse, apiUrl } from './client';

export interface Project {
  id: number;
  name: string;
  teamId: number;
  settings: Record<string, string>;
  createdAt: string;
}

export interface ProjectListResponse {
  projects: Project[];
}

export interface ProjectResponse {
  project: Project;
}

export async function getProjects(teamId: string | number): Promise<Project[]> {
  const res = await fetch(apiUrl(`/api/teams/${teamId}/projects`), {
    headers: authHeaders(),
  });
  const data = await handleResponse<ProjectListResponse>(res);
  return data.projects;
}

export async function getProject(id: string | number): Promise<Project> {
  const res = await fetch(apiUrl(`/api/projects/${id}`), {
    headers: authHeaders(),
  });
  const data = await handleResponse<ProjectResponse>(res);
  return data.project;
}

export async function createProject(teamId: string | number, name: string, description?: string): Promise<Project> {
  const res = await fetch(apiUrl(`/api/teams/${teamId}/projects`), {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({
      name,
      ...(description ? { settings: { description } } : {}),
    }),
  });
  const data = await handleResponse<ProjectResponse>(res);
  return data.project;
}