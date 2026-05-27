import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../backend/src/index';
describe('Basic API tests', () => {
    it('should return 200 for the root endpoint', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toContain('SaaS Forge API');
    });
});
//# sourceMappingURL=basic.test.js.map