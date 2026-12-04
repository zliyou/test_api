import { Injectable } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { prisma } from '../lib/prisma.js';
import { PostSearchQuery } from './post.controller.js';

@Injectable()
export class PostService {
  async create(createPostDto: CreatePostDto) {
    const { images, ...postData } = createPostDto;
    const result = await prisma.post.create({
      data: {
        ...postData,
        images: {
          create: images,
        }
      }
    })
    return {
      post_id: result.id
    };
  }

  findAll(query: PostSearchQuery) {
    const post = prisma.post.findMany({
      where: {
        title: { contains: query?.title },
        status: query?.status || 1,
      },
      include: {
        images: true
      },
      take: +query.pageSize,
      skip: (query.page - 1) * query.pageSize,
      orderBy: {
        id: 'asc'
      }
    });
    return post;
  }

  findOne(id: number) {
    const result = prisma.post.findUnique({
      where: {
        id
      },
      include: {
        images: true,
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
            describe: true
          }
        }
      }
    })
    return result
  }

  async update(id: number, updatePostDto: UpdatePostDto) {
    const { images, ...postData } = updatePostDto;
    // 提取有id的图片（已存在的）
    const existingImageIds = images?.flatMap(el => el.id ? [el.id] : []) ?? [];

    // 使用事务确保原子性
    const result = await prisma.$transaction(async (tx) => {
      // 删除不在新数组中的图片
      if (images) {
        await tx.postImage.deleteMany({
          where: {
            postId: id,
            id: existingImageIds.length > 0
              ? { notIn: existingImageIds }
              : undefined,
          }
        });
      }

      // 更新帖子和图片
      return tx.post.update({
        where: { id },
        data: {
          ...postData,
          images: images ? {
            upsert: images.map(img => ({
              where: { id: img.id ?? -1 }, // 有id匹配，无id用-1走create
              update: {
                url: img.url,
                caption: img.caption,
                sort: img.sort,
              },
              create: {
                url: img.url,
                caption: img.caption,
                sort: img.sort,
              }
            }))
          } : undefined,
        }
      });
    });

    return { post_id: result.id };
  }

  async remove(id: number) {
    await prisma.post.delete({
      where: { id }
    })
    return null;
  }
}
