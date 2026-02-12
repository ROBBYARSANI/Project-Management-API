import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({ example: 'budi@email.com', description: 'Email user' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'passwordku', description: 'Password user' })
  @IsString()
  password: string;
}
