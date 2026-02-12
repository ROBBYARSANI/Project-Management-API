import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'Budi', description: 'Nama lengkap user' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'budi@email.com', description: 'Email user' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'passwordku', description: 'Password user (min 6 karakter)' })
  @IsString()
  @MinLength(6)
  password: string;
}
