import {
    ForbiddenException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentsService {
    constructor(private prisma: PrismaService) { }

    async checkTaskOwnership(taskId: string, userId: string) {
        const task = await this.prisma.task.findUnique({
            where: { id: taskId },
            include: { project: true },
        });

        if (!task) {
            throw new NotFoundException('Task not found');
        }

        if (task.project.userId !== userId) {
            throw new ForbiddenException('Access denied');
        }

        return task;
    }

    async create(taskId: string, userId: string, dto: CreateCommentDto) {
        await this.checkTaskOwnership(taskId, userId);

        return this.prisma.comment.create({
            data: {
                ...dto,
                taskId,
            },
        });
    }

    async findAll(taskId: string, userId: string) {
        await this.checkTaskOwnership(taskId, userId);

        return this.prisma.comment.findMany({
            where: { taskId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string, taskId: string, userId: string) {
        await this.checkTaskOwnership(taskId, userId);

        const comment = await this.prisma.comment.findUnique({
            where: { id },
        });

        if (!comment || comment.taskId !== taskId) {
            throw new NotFoundException('Comment not found');
        }

        return comment;
    }

    async update(id: string, taskId: string, userId: string, dto: UpdateCommentDto) {
        await this.findOne(id, taskId, userId);

        return this.prisma.comment.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: string, taskId: string, userId: string) {
        await this.findOne(id, taskId, userId);

        return this.prisma.comment.delete({
            where: { id },
        });
    }
}
