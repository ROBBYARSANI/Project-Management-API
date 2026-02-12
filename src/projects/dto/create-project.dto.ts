import { IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ description: 'Judul proyek', example: 'Aplikasi Manajemen Tugas' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ description: 'Deskripsi proyek', example: 'Proyek untuk mengelola tugas dan tim' })
  @IsOptional()
  @IsString()
  description?: string;
}