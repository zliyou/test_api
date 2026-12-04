import { Injectable } from '@nestjs/common';
import { CreateTagDto } from './dto/create-tag.dto.js';
import { UpdateTagDto } from './dto/update-tag.dto.js';
import { prisma } from '../lib/prisma.js';
import { TagSearchQuery } from './tag.controller.js';

@Injectable()
export class TagService {
  async create(createTagDto: CreateTagDto) {
    const result = await prisma.tag.create({
      data: createTagDto,
    });
    return { tag_id: result.id };
  }

  findAll(query: TagSearchQuery) {
    return prisma.tag.findMany({
      where: {
        name: { contains: query?.name },
        status: 1,
      },
      take: +query.pageSize,
      skip: (query.page - 1) * query.pageSize,
      orderBy: { sort: 'asc' },
    });
  }

  findOne(id: number) {
    return prisma.tag.findFirst({
      where: { id, status: 1 },
      include: {
        photos: {
          include: {
            photo: {
              include: { category: true },
            },
          },
        },
      },
    });
  }

  async update(id: number, updateTagDto: UpdateTagDto) {
    await prisma.tag.update({
      where: { id, status: 1 },
      data: updateTagDto,
    });
    return { tag_id: id };
  }

  async remove(id: number) {
    await prisma.tag.update({
      where: { id },
      data: { status: 0 },
    });
    return null;
  }
}
