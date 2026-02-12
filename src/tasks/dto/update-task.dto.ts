import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateTaskDto } from './create-task.dto';
import { TaskStatus } from '@prisma/client';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
	@ApiPropertyOptional({ description: 'Judul tugas', example: 'Update judul tugas' })
	title?: string;

	@ApiPropertyOptional({ description: 'Status tugas', enum: TaskStatus, example: TaskStatus.IN_PROGRESS })
	status?: TaskStatus;
}
