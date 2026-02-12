import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async register(name: string, email: string, password: string) {
        const hashedPassword = await bcrypt.hash(password, 10);

        try {
            const user = await this.usersService.createUser({
                name,
                email,
                password: hashedPassword,
            });

            const { password: _, ...safeUser } = user;

            return {
                message: 'User registered successfully',
                user: safeUser,
            };
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new ConflictException('Email already exists');
                }
            }
            throw error;
        }
    }

    async login(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const payload = {
            sub: user.id,
            email: user.email,
            name: user.name,
        };

        const token = await this.jwtService.signAsync(payload);

        return {
            message: 'Login successful',
            access_token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }
}
