import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }


    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Register user baru' })
    @ApiBody({ type: CreateUserDto })
    @ApiResponse({ status: 201, description: 'User berhasil register' })
    register(@Body() body: CreateUserDto) {
        return this.authService.register(body.name, body.email, body.password);
    }


    @Post('login')
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Login user' })
    @ApiBody({ type: LoginUserDto })
    @ApiResponse({ status: 201, description: 'User berhasil login dan mendapatkan JWT' })
    login(@Body() body: LoginUserDto) {
        return this.authService.login(body.email, body.password);
    }
}
