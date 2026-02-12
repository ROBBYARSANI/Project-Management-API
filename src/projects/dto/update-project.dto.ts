import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateProjectDto } from './create-project.dto';

export class UpdateProjectDto extends PartialType(CreateProjectDto) {
	@ApiPropertyOptional({ description: 'Judul proyek', example: 'Update judul proyek' })
	title?: string;

	@ApiPropertyOptional({ description: 'Deskripsi proyek', example: 'Update deskripsi proyek' })
	description?: string;
}