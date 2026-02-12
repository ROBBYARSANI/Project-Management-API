import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TaskStatus } from '@prisma/client';

export class CreateTaskDto {
    @ApiProperty({ description: 'Judul tugas', example: 'Buat halaman login' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ description: 'Status tugas', enum: TaskStatus, example: TaskStatus.TODO })
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
