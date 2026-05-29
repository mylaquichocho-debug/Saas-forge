import { describe, it, expect, beforeEach, vi } from 'vitest';
import request from 'supertest';
import { app } from '../backend/src/index';

const { mocks } = vi.hoisted(() => {
  const state = {
    users: [] as any[],
    teams: [] as any[],
    projects: [] as any[]
  };
  return {
    mocks: {
      state,
      getUsers: vi.fn(() => state.users),
      saveUsers: vi.fn((newUsers) => { state.users = newUsers; }),
      getTeams: vi.fn(() => state.teams),
      saveTeams: vi.fn((newTeams) => { state.teams = newTeams; }),
      getProjects: vi.fn(() => state.projects),
      saveProjects: vi.fn((newProjects) => { state.projects = newProjects; }),
    }
  };
});

vi.mock('../backend/src/db/index', () => ({
  default: mocks,
  ...mocks
}));

vi.mock('../backend/src/db/index.js', () => ({
  default: mocks,
  ...mocks
}));

describe('Projects API', () => {
  let token: string;
  let userId: number;
  let teamId: number;

  beforeEach(async () => {
    mocks.state.users = [];
    mocks.state.teams = [];
    mocks.state.projects = [];
    vi.clearAllMocks();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        email: 'project-owner@example.com',
        password: 'password123',
        name: 'Project Owner'
      });
    
    token = signupRes.body.token;
    userId = signupRes.body.user.id;

    const teamRes = await request(app)
      .post('/api/teams')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Project Team' });
    
    teamId = teamRes.body.team.id;
  });

  describe('POST /api/teams/:id/projects', () => {
    it('should create a new project in a team', async () => {
      const response = await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'New Project', settings: { theme: 'dark' } });

      expect(response.status).toBe(201);
      expect(response.body.project).toHaveProperty('name', 'New Project');
      expect(response.body.project).toHaveProperty('teamId', teamId);
      expect(response.body.project.settings).toHaveProperty('theme', 'dark');
    });

    it('should return 403 if user is not a member of the team', async () => {
       const otherSignupRes = await request(app)
        .post('/api/auth/signup')
        .send({
          email: 'other@example.com',
          password: 'password123',
          name: 'Other User'
        });
      const otherToken = otherSignupRes.body.token;

      const response = await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ name: 'Unauthorized Project' });

      expect(response.status).toBe(403);
    });
  });

  describe('GET /api/teams/:id/projects', () => {
    it('should return projects for a team', async () => {
      await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Project 1' });

      const response = await request(app)
        .get(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.projects).toHaveLength(1);
      expect(response.body.projects[0]).toHaveProperty('name', 'Project 1');
    });
  });

  describe('GET /api/projects/:id', () => {
    it('should return a project by id', async () => {
      const createRes = await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Get Me' });
      const projectId = createRes.body.project.id;

      const response = await request(app)
        .get(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.project).toHaveProperty('name', 'Get Me');
    });
  });

  describe('PUT /api/projects/:id', () => {
    it('should update a project', async () => {
      const createRes = await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Old Project' });
      const projectId = createRes.body.project.id;

      const response = await request(app)
        .put(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'New Project Name', settings: { theme: 'light' } });

      expect(response.status).toBe(200);
      expect(response.body.project).toHaveProperty('name', 'New Project Name');
      expect(response.body.project.settings).toHaveProperty('theme', 'light');
    });
  });

  describe('DELETE /api/projects/:id', () => {
    it('should delete a project', async () => {
      const createRes = await request(app)
        .post(`/api/teams/${teamId}/projects`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'To Delete' });
      const projectId = createRes.body.project.id;

      const response = await request(app)
        .delete(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Project deleted successfully');

      const getRes = await request(app)
        .get(`/api/projects/${projectId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(getRes.status).toBe(404);
    });
  });
});
