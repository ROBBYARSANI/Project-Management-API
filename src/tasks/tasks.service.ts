import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async checkProjectOwnership(projectId: string, userId: string) {
        const project = await this.prisma.project.findUnique({
            where: { id: projectId },
        });

        if (!project) {
            throw new NotFoundException('Project not found');
        }

        if (project.userId !== userId) {
            throw new ForbiddenException('Access denied');
        }

        return project;
    }

    async create(projectId: string, userId: string, dto: CreateTaskDto) {
        await this.checkProjectOwnership(projectId, userId);

        return this.prisma.task.create({
            data: {
                ...dto,
                projectId,
            },
        });
    }

    async findAll(projectId: string, userId: string) {
        await this.checkProjectOwnership(projectId, userId);

        return this.prisma.task.findMany({
            where: { projectId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string, projectId: string, userId: string) {
        await this.checkProjectOwnership(projectId, userId);

        const task = await this.prisma.task.findFirst({
            where: {
                id,
                projectId,
            },
        });

        if (!task) {
            throw new NotFoundException('Task not found');
        }

        return task;
    }


    async update(id: string, projectId: string, userId: string, dto: UpdateTaskDto) {
        await this.findOne(id, projectId, userId);

        return this.prisma.task.update({
            where: { id },
            data: dto,
        });
    }


    async remove(id: string, projectId: string, userId: string) {
        await this.findOne(id, projectId, userId);

        return this.prisma.task.delete({
            where: { id },
        });
    }

}
