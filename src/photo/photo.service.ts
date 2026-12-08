import { Injectable } from '@nestjs/common';
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { prisma } from '../lib/prisma.js';
import { PhotoSearchQuery } from './photo.controller.js';

/** 将 PhotoTag[] 扁平化为 Tag[] */
function flattenTags(photo: any) {
  if (!photo) return photo;
  return {
    ...photo,
    tags: photo.tags?.map((pt: any) => ({
      id: pt.tag.id,
      name: pt.tag.name,
      describe: pt.tag.describe,
    })) ?? [],
  };
}

@Injectable()
export class PhotoService {
  async create(createPhotoDto: CreatePhotoDto) {
    const { tagIds, ...photoData } = createPhotoDto;
    const result = await prisma.photo.create({
      data: {
        ...photoData,
        tags: tagIds?.length
          ? {
              create: tagIds.map((tagId) => ({ tagId })),
            }
          : undefined,
      },
    });
    return { photo_id: result.id };
  }

  async findAll(query: PhotoSearchQuery) {
    const where: any = { status: 1 };

    if (query?.categoryId) {
      where.categoryId = +query.categoryId;
    }

    if (query?.tagIds?.length) {
      where.AND = query.tagIds.map((tagId) => ({
        tags: { some: { tagId: +tagId } },
      }));
    }

    if (query?.title) {
      where.title = { contains: query.title };
    }

    const photos = await prisma.photo.findMany({
      where,
      include: {
        category: { select: { id: true, name: true } },
        tags: { include: { tag: true } },
      },
      take: +query.pageSize,
      skip: (query.page - 1) * query.pageSize,
      orderBy: { sort: 'asc' },
    });
    return photos.map(flattenTags);
  }

  async findOne(id: number) {
    const photo = await prisma.photo.findFirst({
      where: { id, status: 1 },
      include: {
        category: true,
        tags: { include: { tag: true } },
      },
    });
    return flattenTags(photo);
  }

  async update(id: number, updatePhotoDto: UpdatePhotoDto) {
    const { tagIds, ...photoData } = updatePhotoDto;

    const result = await prisma.$transaction(async (tx) => {
      // 如果传了 tagIds，先清空旧关联再重建
      if (tagIds !== undefined) {
        await tx.photoTag.deleteMany({ where: { photoId: id } });
        if (tagIds.length > 0) {
          await tx.photoTag.createMany({
            data: tagIds.map((tagId) => ({ photoId: id, tagId })),
          });
        }
      }

      return tx.photo.update({
        where: { id, status: 1 },
        data: photoData,
      });
    });

    return { photo_id: result.id };
  }

  async remove(id: number) {
    await prisma.$transaction(async (tx) => {
      await tx.photoTag.deleteMany({ where: { photoId: id } });
      await tx.photo.delete({ where: { id } });
    });
    return null;
  }
}
