import { authHeaders, handleResponse, apiUrl } from './client';

export interface Team {
  id: string | number;
  name: string;
  created_by: string | number;
  created_at: string;
}

export interface TeamListResponse {
  teams: Team[];
}

export interface TeamResponse {
  team: Team;
}

export async function getTeams(): Promise<Team[]> {
  const res = await fetch(apiUrl('/api/teams'), {
    headers: authHeaders(),
  });
  const data = await handleResponse<TeamListResponse>(res);
  return data.teams;
}

export async function getTeam(id: string | number): Promise<Team> {
  const res = await fetch(apiUrl(`/api/teams/${id}`), {
    headers: authHeaders(),
  });
  const data = await handleResponse<TeamResponse>(res);
  return data.team;
}

export async function createTeam(name: string): Promise<Team> {
  const res = await fetch(apiUrl('/api/teams'), {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ name }),
  });
  const data = await handleResponse<TeamResponse>(res);
  return data.team;
}
