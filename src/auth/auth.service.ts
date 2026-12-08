import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthLoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { prisma } from '../lib/prisma.js';
import bcrypt from 'bcryptjs';
import { MailerService } from '@nestjs-modules/mailer';
import { InjectRedis, RedisModule } from '@nestjs-modules/ioredis';
import { Redis } from 'ioredis';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRedis() private readonly redis: Redis,
    private readonly mailerService: MailerService) {
    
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
    const accessionToken = await this.jwtService.signAsync(payload)
    return {
      token: accessionToken,
      user
    };
  }

  async sendEmail(to: string) {
    // 生成 6 位数字验证码，并转为字符串（Redis 存字符串）
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('target code', code);
    // 存储到 Redis，key 为 code:邮箱，5 分钟后自动过期
    await this.redis.set(`user_create_code:${to}`, code, 'EX', 300);
    console.log('target code', code);
    this.mailerService.sendMail({
      to,
      subject: '您的验证码',
      html: `您的验证码是：<b>${code}</b>，5分钟内有效。`,
    })
    return code;
  }
}
