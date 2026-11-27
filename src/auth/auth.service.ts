import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthLoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { prisma } from '../lib/prisma.js';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {
    
  }
  async login({ email, code, password }: AuthLoginDto) {
    const user = await prisma.user.findFirst({
      where: {
        email,
        status: 1
      }
    })
    if(!user) {
      throw new UnauthorizedException('未找到该用户')
    }
    const isValidate = await bcrypt.compare(password, user.password)
    if(!isValidate) {
      throw new UnauthorizedException('账号或密码错误')
    }
    const payload = {
      id: user.id,
      email,
    };
    const accessionToken = this.jwtService.signAsync(payload)
    return accessionToken;
  }
}
