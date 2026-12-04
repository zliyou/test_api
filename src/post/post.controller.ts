import { Controller, Get, Post, Body, Patch, Param, Delete, SerializeOptions, Query, Request, Req } from '@nestjs/common';
import { PostService } from './post.service.js';
import { CreatePostDto } from './dto/create-post.dto.js';
import { UpdatePostDto } from './dto/update-post.dto.js';
import { PostEntity } from './entities/post.entity.js';

export interface PostSearchQuery {
  page: number
  pageSize: number
  title?: string
  status?: number
}

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}
  
  @Post()
  create(@Body() createPostDto: CreatePostDto, @Request() req: Request & {token_user: {id:number}}) {
    return this.postService.create({
      ...createPostDto,
      userId: req.token_user.id
    });
  }

  @Get()
  @SerializeOptions({ type: PostEntity, excludeExtraneousValues: true })
  findAll(@Query() body: PostSearchQuery) {
    return this.postService.findAll(body);
  }

  @Get(':id')
  @SerializeOptions({ type: PostEntity, excludeExtraneousValues: true, groups: ['detail'] })
  findOne(@Param('id') id: string) {
    return this.postService.findOne(+id);
  }

  @Patch()
  update(@Body('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postService.update(+id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postService.remove(+id);
  }
}
