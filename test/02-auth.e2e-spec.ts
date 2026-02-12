import request from 'supertest';
import { app, setupApp, closeApp } from './setup';

describe('Auth Module (e2e)', () => {
    beforeAll(async () => {
        await setupApp();
    });

    it('should login successfully', async () => {
        const res = await request(app.getHttpServer())
            .post('/auth/login')
            .send({
                email: 'robby@test.com',
                password: '123456',
            });

        expect(res.status).toBe(201);
        expect(res.body.access_token).toBeDefined();
    });
});
