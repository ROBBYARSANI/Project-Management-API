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
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('projects/:projectId/tasks')
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Buat task pada project' })
    @ApiBody({ type: CreateTaskDto })
    @ApiResponse({ status: 201, description: 'Task berhasil dibuat.' })
    create(
        @GetUser('id') userId: string,
        @Param('projectId') projectId: string,
        @Body() dto: CreateTaskDto,
    ) {
        return this.tasksService.create(projectId, userId, dto);
    }

    @Get()
    @ApiOperation({ summary: 'Lihat semua task pada project' })
    @ApiResponse({ status: 200, description: 'Daftar task.' })
    findAll(@GetUser('id') userId: string, @Param('projectId') projectId: string) {
        return this.tasksService.findAll(projectId, userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Lihat detail task' })
    @ApiResponse({ status: 200, description: 'Detail task.' })
    findOne(
        @GetUser('id') userId: string,
        @Param('projectId') projectId: string,
        @Param('id') id: string,
    ) {
        return this.tasksService.findOne(id, projectId, userId);
    }

    @Patch(':id')
    update(
        @GetUser('id') userId: string,
        @Param('projectId') projectId: string,
        @Param('id') id: string,
        @Body() dto: UpdateTaskDto,
    ) {
        return this.tasksService.update(id, projectId, userId, dto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(
        @GetUser('id') userId: string,
        @Param('projectId') projectId: string,
        @Param('id') id: string,
    ) {
        return this.tasksService.remove(id, projectId, userId);
    }
}
