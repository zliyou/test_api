import { Controller, Get, Post, Body, Patch, Param, Delete, SerializeOptions, Query } from '@nestjs/common';
import { PhotoService } from './photo.service.js';
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { PhotoEntity } from './entities/photo.entity.js';

export interface PhotoSearchQuery {
  page: number;
  pageSize: number;
  categoryId?: number;
  tagIds?: number[];
  title?: string;
}

@Controller('photo')
export class PhotoController {
  constructor(private readonly photoService: PhotoService) {}

  @Post()
  create(@Body() createPhotoDto: CreatePhotoDto) {
    return this.photoService.create(createPhotoDto);
  }

  @Get()
  @SerializeOptions({ type: PhotoEntity, excludeExtraneousValues: true })
  findAll(@Query() query: PhotoSearchQuery) {
    return this.photoService.findAll(query);
  }

  @Get(':id')
  @SerializeOptions({ type: PhotoEntity, excludeExtraneousValues: true, groups: ['detail'] })
  findOne(@Param('id') id: string) {
    return this.photoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePhotoDto: UpdatePhotoDto) {
    return this.photoService.update(+id, updatePhotoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.photoService.remove(+id);
  }
}
