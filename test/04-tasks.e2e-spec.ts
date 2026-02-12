import request from 'supertest';
import { app, token, projectId, setupApp, closeApp } from './setup';

describe('Tasks Module (e2e)', () => {
    beforeAll(async () => {
        await setupApp();
        
        // Create project first for tasks
        if (!global.projectId) {
            const projectRes = await request(app.getHttpServer())
                .post('/projects')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Project for Tasks',
                    description: 'Testing project for tasks',
                });
            global.projectId = projectRes.body.id;
        }
    });

    it('should create task in project', async () => {
        const res = await request(app.getHttpServer())
            .post(`/projects/${global.projectId}/tasks`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Task E2E',
            });

        expect(res.status).toBe(201);
        expect(res.body.id).toBeDefined();

        global.taskId = res.body.id;
    });

    it('should update task status', async () => {
        const res = await request(app.getHttpServer())
            .patch(`/projects/${global.projectId}/tasks/${global.taskId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                status: 'DONE',
            });

        expect(res.status).toBe(200);
    });
});
