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
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { GetUser } from '../auth/decorators/get-user.decorator';

@ApiTags('Projects')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('projects')
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }


    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Buat proyek baru' })
    @ApiResponse({ status: 201, description: 'Proyek berhasil dibuat.' })
    create(@GetUser('id') userId: string, @Body() dto: CreateProjectDto) {
        return this.projectsService.create(userId, dto);
    }


    @Get()
    @ApiOperation({ summary: 'Lihat semua proyek milik user' })
    @ApiResponse({ status: 200, description: 'Daftar proyek user.' })
    findAll(@GetUser('id') userId: string) {
        return this.projectsService.findAll(userId);
    }


    @Get(':id')
    @ApiOperation({ summary: 'Lihat detail proyek' })
    @ApiResponse({ status: 200, description: 'Detail proyek.' })
    findOne(@GetUser('id') userId: string, @Param('id') id: string) {
        return this.projectsService.findOne(id, userId);
    }

    @Patch(':id')
    update(
        @GetUser('id') userId: string,
        @Param('id') id: string,
        @Body() dto: UpdateProjectDto,
    ) {
        return this.projectsService.update(id, userId, dto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@GetUser('id') userId: string, @Param('id') id: string) {
        return this.projectsService.remove(id, userId);
    }
}
