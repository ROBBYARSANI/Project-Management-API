import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

export let app: INestApplication;
export let prisma: PrismaService;
export let token: string;
export let projectId: string;
export let taskId: string;

let isSetup = false;

export async function setupApp() {
  if (isSetup) return;
  
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleFixture.createNestApplication();
  await app.init();

  prisma = app.get(PrismaService);

  // Reset database
  await prisma.comment.deleteMany();
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Register user
  await request(app.getHttpServer())
    .post('/auth/register')
    .send({
      name: 'Robby',
      email: 'robby@test.com',
      password: '123456',
    });

  // Login user
  const res = await request(app.getHttpServer())
    .post('/auth/login')
    .send({
      email: 'robby@test.com',
      password: '123456',
    });

  token = res.body.access_token;
  isSetup = true;
}

export async function closeApp() {
  if (app) {
    await app.close();
    isSetup = false;
  }
}
