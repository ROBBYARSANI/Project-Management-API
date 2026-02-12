import request from 'supertest';
import { app, token, projectId, setupApp, closeApp } from './setup';

describe('Projects Module (e2e)', () => {
    beforeAll(async () => {
        await setupApp();
    });

    it('should create project', async () => {
        const res = await request(app.getHttpServer())
            .post('/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Project E2E',
                description: 'Testing project',
            });

        expect(res.status).toBe(201);
        expect(res.body.id).toBeDefined();

        global.projectId = res.body.id;
    });

    it('should get all projects', async () => {
        const res = await request(app.getHttpServer())
            .get('/projects')
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
