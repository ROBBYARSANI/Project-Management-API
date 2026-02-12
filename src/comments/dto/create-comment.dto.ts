import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
    @ApiProperty({ description: 'Isi komentar', example: 'Tugas ini sudah selesai.' })
    @IsString()
    content: string;
}
