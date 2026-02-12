import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@ApiTags('Comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('projects/:projectId/tasks/:taskId/comments')
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Buat komentar pada task' })
    @ApiBody({ type: CreateCommentDto })
    @ApiResponse({ status: 201, description: 'Komentar berhasil dibuat.' })
    create(
        @GetUser('id') userId: string,
        @Param('taskId') taskId: string,
        @Body() dto: CreateCommentDto,
    ) {
        return this.commentsService.create(taskId, userId, dto);
    }

    @Get()
    @ApiOperation({ summary: 'Lihat semua komentar pada task' })
    @ApiResponse({ status: 200, description: 'Daftar komentar.' })
    findAll(@GetUser('id') userId: string, @Param('taskId') taskId: string) {
        return this.commentsService.findAll(taskId, userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Lihat detail komentar' })
    @ApiResponse({ status: 200, description: 'Detail komentar.' })
    findOne(
        @GetUser('id') userId: string,
        @Param('taskId') taskId: string,
        @Param('id') id: string,
    ) {
        return this.commentsService.findOne(id, taskId, userId);
    }

    @Patch(':id')
    update(
        @GetUser('id') userId: string,
        @Param('taskId') taskId: string,
        @Param('id') id: string,
        @Body() dto: UpdateCommentDto,
    ) {
        return this.commentsService.update(id, taskId, userId, dto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(
        @GetUser('id') userId: string,
        @Param('taskId') taskId: string,
        @Param('id') id: string,
    ) {
        return this.commentsService.remove(id, taskId, userId);
    }
}
