import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { prisma } from '../lib/prisma.js';
import { UserSearchQuery } from './user.controller.js';
import bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  async create(createUserDto: CreateUserDto) {
    const code = createUserDto.code;
    delete createUserDto.code;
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
