import { PartialType } from '@nestjs/mapped-types';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { CreateCommentDto } from './create-comment.dto';

export class UpdateCommentDto extends PartialType(CreateCommentDto) {
	@ApiPropertyOptional({ description: 'Isi komentar', example: 'Update komentar.' })
	content?: string;
}
