import { Controller, Get, Post, Body, Patch, Param, Delete, SerializeOptions, Query } from '@nestjs/common';
import { TagService } from './tag.service.js';
import { CreateTagDto } from './dto/create-tag.dto.js';
import { UpdateTagDto } from './dto/update-tag.dto.js';
import { TagEntity } from './entities/tag.entity.js';

export interface TagSearchQuery {
  page: number;
  pageSize: number;
  name?: string;
}

@Controller('tag')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Post()
  create(@Body() createTagDto: CreateTagDto) {
    return this.tagService.create(createTagDto);
  }

  @Get()
  @SerializeOptions({ type: TagEntity, excludeExtraneousValues: true })
  findAll(@Query() query: TagSearchQuery) {
    return this.tagService.findAll(query);
  }

  @Get(':id')
  @SerializeOptions({ type: TagEntity, excludeExtraneousValues: true, groups: ['detail'] })
  findOne(@Param('id') id: string) {
    return this.tagService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTagDto: UpdateTagDto) {
    return this.tagService.update(+id, updateTagDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tagService.remove(+id);
  }
}
