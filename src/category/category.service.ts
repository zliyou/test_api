import { Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { prisma } from '../lib/prisma.js';
import { CategorySearchQuery } from './category.controller.js';

@Injectable()
export class CategoryService {
  async create(createCategoryDto: CreateCategoryDto) {
    const result = await prisma.category.create({
      data: createCategoryDto,
    });
    return { category_id: result.id };
  }

  async findAll(query: CategorySearchQuery) {
    const where: Record<string, unknown> = { status: 1 }
    if(query.name) {
      where['name'] = {contains: query?.name}
    }
    const [list, total] = await Promise.all([
      prisma.category.findMany({
        where,
        select: {
          id: true,
          name: true,
          describe: true,
          cover: true,
          sort: true,
          createAt: true,
          updatedAt: true,
          _count: { select: { photos: true } },
        },
        take: +query.pageSize,
        skip: (query.page - 1) * query.pageSize,
        orderBy: { sort: 'asc' },
      }),
      prisma.category.count({
        where
      })
    ])
    return {
      list,
      total
    }
  }

  findOne(id: number) {
    return prisma.category.findFirst({
      where: { id, status: 1 },
      include: {
        photos: {
          where: { status: 1 },
          include: { tags: { include: { tag: true } } },
        },
      },
    });
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    await prisma.category.update({
      where: { id, status: 1 },
      data: updateCategoryDto,
    });
    return { category_id: id };
  }

  async remove(id: number) {
    await prisma.category.update({
      where: { id },
      data: { status: 0 },
    });
    return null;
  }
}
