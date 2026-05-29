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

// Mock with multiple possible paths just in case
vi.mock('../backend/src/db/index', () => ({
  default: mocks,
  ...mocks
}));

vi.mock('../backend/src/db/index.js', () => ({
  default: mocks,
  ...mocks
}));

describe('Teams API', () => {
  let token: string;
  let userId: number;

  beforeEach(async () => {
    mocks.state.users = [];
    mocks.state.teams = [];
    mocks.state.projects = [];
    vi.clearAllMocks();

    const signupRes = await request(app)
      .post('/api/auth/signup')
      .send({
        email: 'team-owner@example.com',
        password: 'password123',
        name: 'Team Owner'
      });
    
    token = signupRes.body.token;
    userId = signupRes.body.user.id;
  });

  describe('POST /api/teams', () => {
    it('should create a new team', async () => {
      const response = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'New Team' });

      expect(response.status).toBe(201);
      expect(response.body.team).toHaveProperty('name', 'New Team');
      expect(response.body.team).toHaveProperty('ownerId', userId);
      expect(response.body.team.members).toContain(userId);
    });

    it('should return 400 if name is missing', async () => {
      const response = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Team name is required');
    });
  });

  describe('GET /api/teams', () => {
    it('should return teams for the authenticated user', async () => {
      await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Team 1' });

      const response = await request(app)
        .get('/api/teams')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.teams).toHaveLength(1);
      expect(response.body.teams[0]).toHaveProperty('name', 'Team 1');
    });
  });

  describe('GET /api/teams/:id', () => {
    it('should return a team by id', async () => {
      const createRes = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Team to Get' });

      const teamId = createRes.body.team.id;

      const response = await request(app)
        .get(`/api/teams/${teamId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.team).toHaveProperty('name', 'Team to Get');
    });

    it('should return 404 for non-existent team', async () => {
      const response = await request(app)
        .get('/api/teams/999')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/teams/:id', () => {
    it('should update a team name if owner', async () => {
      const createRes = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Old Name' });
      const teamId = createRes.body.team.id;

      const response = await request(app)
        .put(`/api/teams/${teamId}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'New Name' });

      expect(response.status).toBe(200);
      expect(response.body.team).toHaveProperty('name', 'New Name');
    });
  });

  describe('DELETE /api/teams/:id', () => {
    it('should delete a team if owner', async () => {
      const createRes = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'To Delete' });
      const teamId = createRes.body.team.id;

      const response = await request(app)
        .delete(`/api/teams/${teamId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Team deleted successfully');

      const getRes = await request(app)
        .get(`/api/teams/${teamId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(getRes.status).toBe(404);
    });
  });

  describe('POST /api/teams/:id/members', () => {
    it('should add a member to the team if owner', async () => {
      const createRes = await request(app)
        .post('/api/teams')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Add Member Team' });
      const teamId = createRes.body.team.id;

      const response = await request(app)
        .post(`/api/teams/${teamId}/members`)
        .set('Authorization', `Bearer ${token}`)
        .send({ userId: 12345 });

      expect(response.status).toBe(200);
      expect(response.body.team.members).toContain(12345);
    });
  });
});
