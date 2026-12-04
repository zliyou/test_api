import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthLoginDto } from './dto/login.dto.js';
import { Public } from '../common/decorators/public.decorator.js';

@Public()
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post()
  login(@Body() loginDto: AuthLoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('get_code')
  sendEmail(@Query("email") email: string) {
    return this.authService.sendEmail(email);
  }
}
