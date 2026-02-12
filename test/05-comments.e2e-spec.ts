import request from 'supertest';
import { app, token, setupApp, closeApp } from './setup';

describe('Comments Module (e2e)', () => {
    beforeAll(async () => {
        await setupApp();
        
        // Create project and task first for comments
        if (!global.projectId) {
            const projectRes = await request(app.getHttpServer())
                .post('/projects')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Project for Comments',
                    description: 'Testing project for comments',
                });
            global.projectId = projectRes.body.id;
        }
        
        if (!global.taskId) {
            const taskRes = await request(app.getHttpServer())
                .post(`/projects/${global.projectId}/tasks`)
                .set('Authorization', `Bearer ${token}`)
                .send({
                    title: 'Task for Comments',
                });
            global.taskId = taskRes.body.id;
        }
    });

    it('should create comment on task', async () => {
        const res = await request(app.getHttpServer())
            .post(`/projects/${global.projectId}/tasks/${global.taskId}/comments`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                content: 'Comment E2E',
            });

        expect(res.status).toBe(201);
    });
});
