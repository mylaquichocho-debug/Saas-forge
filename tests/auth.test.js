import { describe, it, expect, beforeEach, vi } from 'vitest';
import request from 'supertest';
import { app } from '../backend/src/index';
import db from '../backend/src/db/index';
// Mock the database to avoid side effects
vi.mock('../backend/src/db/index', () => {
    let users = [];
    return {
        default: {
            getUsers: vi.fn(() => users),
            saveUsers: vi.fn((newUsers) => {
                users = newUsers;
            }),
        },
        getUsers: vi.fn(() => users),
        saveUsers: vi.fn((newUsers) => {
            users = newUsers;
        }),
    };
});
describe('Auth API', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Reset the internal users array in the mock
        const mockedDb = vi.mocked(db);
        mockedDb.getUsers.mockReturnValue([]);
    });
    describe('POST /api/auth/signup', () => {
        it('should create a new user and return a token', async () => {
            const response = await request(app)
                .post('/api/auth/signup')
                .send({
                email: 'test@example.com',
                password: 'password123',
                name: 'Test User'
            });
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('token');
            expect(response.body.user).toHaveProperty('email', 'test@example.com');
            expect(response.body.user).not.toHaveProperty('password');
        });
        it('should return 400 if email is missing', async () => {
            const response = await request(app)
                .post('/api/auth/signup')
                .send({
                password: 'password123'
            });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('Email and password are required');
        });
        it('should return 400 if email is already taken', async () => {
            // First signup
            await request(app)
                .post('/api/auth/signup')
                .send({
                email: 'duplicate@example.com',
                password: 'password123',
                name: 'First User'
            });
            // Second signup with same email
            const response = await request(app)
                .post('/api/auth/signup')
                .send({
                email: 'duplicate@example.com',
                password: 'password456',
                name: 'Second User'
            });
            expect(response.status).toBe(400);
            expect(response.body.message).toContain('User already exists');
        });
    });
    describe('POST /api/auth/login', () => {
        it('should login an existing user and return a token', async () => {
            // First signup
            await request(app)
                .post('/api/auth/signup')
                .send({
                email: 'login@example.com',
                password: 'password123',
                name: 'Login User'
            });
            // Then login
            const response = await request(app)
                .post('/api/auth/login')
                .send({
                email: 'login@example.com',
                password: 'password123'
            });
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('token');
            expect(response.body.user).toHaveProperty('email', 'login@example.com');
        });
        it('should return 401 for invalid credentials', async () => {
            const response = await request(app)
                .post('/api/auth/login')
                .send({
                email: 'wrong@example.com',
                password: 'wrongpassword'
            });
            expect(response.status).toBe(401);
            expect(response.body.message).toContain('Invalid credentials');
        });
    });
    describe('GET /api/auth/me', () => {
        it('should return user info for a valid token', async () => {
            // Signup to get a token
            const signupRes = await request(app)
                .post('/api/auth/signup')
                .send({
                email: 'me@example.com',
                password: 'password123',
                name: 'Me User'
            });
            const token = signupRes.body.token;
            const response = await request(app)
                .get('/api/auth/me')
                .set('Authorization', `Bearer ${token}`);
            expect(response.status).toBe(200);
            expect(response.body.user).toHaveProperty('email', 'me@example.com');
        });
        it('should return 401 if no token is provided', async () => {
            const response = await request(app).get('/api/auth/me');
            expect(response.status).toBe(401);
        });
    });
});
//# sourceMappingURL=auth.test.js.map