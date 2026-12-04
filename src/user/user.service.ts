import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { prisma } from '../lib/prisma.js';
import { UserSearchQuery } from './user.controller.js';
import bcrypt from 'bcryptjs';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { Redis } from 'ioredis';

@Injectable()
export class UserService {
  constructor(
    @InjectRedis() private readonly redis: Redis,
  ) {}
  async create(createUserDto: CreateUserDto) {
    const code = createUserDto.code;
    delete createUserDto.code;
    const savedCode = await this.redis.get(`user_create_code:${createUserDto.email}`)
    if(!savedCode) {
      throw new UnauthorizedException('请重新请求验证码')
    }
    if(savedCode != code) {
      throw new UnauthorizedException('验证码错误，请重新输入')
    }
    this.redis.del(`user_create_code:${createUserDto.email}`);

    const password = await bcrypt.hash(createUserDto.password, 12)
    const result = await prisma.user.create({
      data: {
        ...createUserDto,
        password
      }
    })
    return {
      user_id: result.id
    };
  }

  findAll(query: UserSearchQuery) {
    const user = prisma.user.findMany({
      where: {
        name: { contains: query?.name },
        email: { contains: query?.email },
        status: 1,
      },
      take: +query.pageSize,
      skip: (query.page - 1) * query.pageSize,
      orderBy: {
        id: 'asc'
      }
    });
    return user;
  }

  findOne(id: number) {
    const result = prisma.user.findUnique({
      where: {
        id,
        status: 1
      },
      include: {
        posts: true
      }
    })
    return result;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const result = await prisma.user.update({
      where: {id, status: 1},
      data: updateUserDto
    })
    return {
      user_id: id
    };
  }

  remove(id: number) {
    return prisma.user.update({
      where: {id},
      data: {
        status: 0
      }
    })
  }
}
